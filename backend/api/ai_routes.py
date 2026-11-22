"""Frontend contracts for the local AI and RAG demo."""

from datetime import date, datetime, timezone
from typing import Annotated, Literal

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field, StringConstraints

from ai.orchestrator.activity import email_drafts, list_actions, record_action
from ai.orchestrator.engine import generate_daily_briefing, generate_email_draft, run_assistant_chat
from ai.rag.vector_store import (
    delete_memory,
    get_all_memories,
    retrieval_status,
    retrieve_relevant_context,
)
from ai.workspace import EMAILS, EVENTS, TASKS, AUTOMATIONS, TODAY, USER_ID, WORKSPACE_TIMEZONE, utc_now


router = APIRouter(prefix="/api", tags=["AI & RAG"])
SourceType = Literal["memory", "email", "calendar", "task", "automation", "conversation"]
ActionStatus = Literal["pending", "running", "completed", "failed", "cancelled"]
MessageText = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=8000)]


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: MessageText


class ChatRequest(BaseModel):
    message: MessageText | None = None
    messages: list[ChatMessage] = Field(default_factory=list)


class RetrieveRequest(BaseModel):
    query: MessageText
    topK: int = Field(default=3, ge=1, le=50)
    sourceTypes: list[SourceType] | None = None


def _citation(document: dict) -> dict:
    return {
        "id": document["id"],
        "content": document["content"],
        "source": {
            "id": document["id"],
            "type": document["source"],
            "title": document["title"],
            "createdAt": document["timestamp"],
        },
        "relevanceScore": document["score"],
    }


@router.post("/assistant/chat")
def assistant_chat(request: ChatRequest):
    history = request.messages.copy()
    if request.message is not None:
        message = request.message
        if history and history[-1].role == "user" and history[-1].content == message:
            history.pop()
    elif history and history[-1].role == "user":
        message = history.pop().content
    else:
        raise HTTPException(422, "Supply a message or end the conversation with a user message.")
    result = run_assistant_chat(message, [turn.model_dump() for turn in history])
    sources = [_citation(document) for document in result["sources"]]
    record_action("search", "Answered a workspace question", f"Retrieved {len(sources)} workspace sources.")
    return {"message": result["reply"], "reply": result["reply"], "sources": sources}


@router.get("/rag/status")
def rag_status():
    return retrieval_status()


@router.get("/rag/memories")
def rag_memories():
    return [
        {
            "id": document["id"],
            "userId": USER_ID,
            "content": document["content"],
            "source": document["source"],
            "category": document["title"],
            "createdAt": document["timestamp"],
            "updatedAt": document["timestamp"],
        }
        for document in get_all_memories()
    ]


@router.post("/rag/retrieve")
def rag_retrieve(request: RetrieveRequest):
    documents = retrieve_relevant_context(request.query, request.topK, source_types=request.sourceTypes)
    return {
        "query": request.query,
        "contexts": [_citation(document) for document in documents],
        "retrievedAt": utc_now(),
    }


@router.delete("/rag/memories/{memory_id}")
def rag_delete_memory(memory_id: str):
    if not delete_memory(memory_id):
        raise HTTPException(404, "Memory not found.")
    return {"deleted": True}


@router.get("/rag/dashboard")
def rag_dashboard():
    memories = get_all_memories()
    return {"rag": {
        **retrieval_status(),
        "memoryCount": len(memories),
        "indexedSourceCount": len(memories),
        "sourceTypes": sorted({item["source"] for item in memories}),
    }}


def _inbox() -> list[dict]:
    drafts = email_drafts()
    return [
        {**email, "requiresApproval": email["id"] in drafts, "draftReply": drafts.get(email["id"])}
        for email in EMAILS
    ]


@router.get("/inbox")
def inbox(limit: int = Query(20, ge=1, le=100)):
    emails = _inbox()
    return {
        "emails": emails[:limit],
        "unreadCount": sum(email["unread"] for email in emails),
        "priorityCount": sum(email["priority"] != "normal" for email in emails),
        "actionRequiredCount": sum(email["requiresApproval"] for email in emails),
    }


@router.get("/inbox/priority")
def priority_inbox(limit: int = Query(5, ge=1, le=100)):
    priority = {"high": 0, "medium": 1}
    emails = [email for email in _inbox() if email["priority"] in priority]
    return {"items": sorted(emails, key=lambda email: priority[email["priority"]])[:limit]}


@router.post("/inbox/{email_id}/draft")
def draft_reply(email_id: str):
    email = next((item for item in EMAILS if item["id"] == email_id), None)
    if email is None:
        raise HTTPException(404, "Email not found.")

    draft = generate_email_draft(email_id, email["subject"], email["sender"], email["body"])
    action = record_action("email", "Drafted a reply", email["subject"], email_id=email_id, draft=draft)
    return {
        "id": action["id"],
        "emailId": email_id,
        "draft": draft,
        "requiresApproval": True,
        "createdAt": action["createdAt"],
    }


@router.get("/ai-actions")
def ai_actions(status: ActionStatus | None = None):
    actions = list_actions()
    return {
        "actions": [action for action in actions if status is None or action["status"] == status],
        "summary": {
            "total": len(actions),
            "completed": sum(action["status"] == "completed" for action in actions),
            "pending": sum(action["status"] in ("pending", "running") for action in actions),
            "failed": sum(action["status"] == "failed" for action in actions),
        },
    }


@router.get("/ai-actions/{action_id}")
def ai_action(action_id: str):
    action = next((item for item in list_actions() if item["id"] == action_id), None)
    if action is None:
        raise HTTPException(404, "AI action not found.")
    return action


@router.get("/dashboard/overview")
def dashboard_overview():
    return {"stats": {
        "inboxCount": len(EMAILS),
        "calendarCount": len(EVENTS),
        "taskCount": len(TASKS),
        "automationCount": sum(item["status"] == "active" for item in AUTOMATIONS),
    }}


@router.get("/dashboard/daily-briefing")
def daily_briefing():
    return generate_daily_briefing()


# Demo reads used by the rest of the dashboard and its shared shell.
@router.get("/auth/me")
def demo_profile():
    return {"authenticated": True, "user": {
        "id": USER_ID, "name": "Alex Morgan", "email": "alex@example.com",
        "timezone": WORKSPACE_TIMEZONE,
    }}


@router.get("/calendar/events")
def calendar_events(
    today_filter: Annotated[Literal["today"] | None, Query(alias="date")] = None,
    startDate: date | None = None,
    endDate: date | None = None,
):
    events = []
    for event in EVENTS:
        start = datetime.fromisoformat(event["startAt"])
        if today_filter == "today" and start.date() != TODAY:
            continue
        if startDate and start.date() < startDate:
            continue
        if endDate and start.date() > endDate:
            continue
        events.append({**event, "start": event["startAt"], "end": event["endAt"], "allDay": False})
    now = datetime.now(timezone.utc)
    return {
        "events": sorted(events, key=lambda event: event["startAt"]),
        "summary": {
            "totalEvents": len(events), "meetings": len(events), "focusBlocks": 0,
            "upcomingEvents": sum(datetime.fromisoformat(event["startAt"]) >= now for event in events),
        },
        "timezone": WORKSPACE_TIMEZONE,
    }


@router.get("/tasks")
def demo_tasks(
    status: Literal["pending", "in_progress", "completed"] | None = None,
    limit: int = Query(50, ge=1, le=100),
):
    tasks = [task for task in TASKS if status is None or task["status"] == status]
    completed = sum(task["status"] == "completed" for task in tasks)
    return {"tasks": tasks[:limit], "total": len(tasks), "openCount": len(tasks) - completed,
            "completedCount": completed}


@router.get("/automations")
def demo_automations():
    return {"automations": list(AUTOMATIONS), "summary": {
        "total": len(AUTOMATIONS),
        "active": sum(item["status"] == "active" for item in AUTOMATIONS),
        "paused": sum(item["status"] == "paused" for item in AUTOMATIONS),
        "drafts": sum(item["status"] == "draft" for item in AUTOMATIONS),
    }}


@router.get("/notifications")
def demo_notifications(limit: int = Query(50, ge=1, le=100)):
    notifications = [
        {
            "id": action["id"], "type": "approval", "title": "Reply draft ready for review",
            "detail": action["description"], "createdAt": action["createdAt"], "read": False,
            "actionUrl": "/inbox",
        }
        for action in list_actions()
        if action.get("metadata", {}).get("requiresApproval")
    ]
    return {"notifications": notifications[:limit], "unreadCount": len(notifications),
            "total": len(notifications)}

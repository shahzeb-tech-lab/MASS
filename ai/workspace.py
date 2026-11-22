"""Synthetic workspace shared by the demo UI and the RAG index."""

from datetime import date, datetime, time, timedelta, timezone


USER_ID = "demo-user"
WORKSPACE_TIMEZONE = "Asia/Kolkata"
# The demo workspace uses IST year-round, including on Windows without tzdata.
IST = timezone(timedelta(hours=5, minutes=30), WORKSPACE_TIMEZONE)
TODAY = datetime.now(IST).date()
DEMO_DAY = TODAY + timedelta(days=(-TODAY.weekday()) % 7)
MONDAY = DEMO_DAY.strftime("%A, %d %B")


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def at(day: date, hour: int, minute: int = 0) -> str:
    return datetime.combine(day, time(hour, minute), IST).isoformat()


def email(id, sender, address, subject, body, hour, priority, category, summary, action):
    return {
        "id": id,
        "sender": sender,
        "senderEmail": address,
        "subject": subject,
        "body": body,
        "preview": summary,
        "timestamp": f"{hour:02d}:00 IST",
        "timestampValue": at(TODAY, hour),
        "priority": priority,
        "category": category,
        "unread": priority != "normal",
        "meetingRequest": category == "meeting",
        "requiresApproval": False,
        "aiSummary": summary,
        "recommendedAction": action,
    }


EMAILS = (
    email(
        "email-roadmap", "Sarah Jenkins", "sarah@example.com", "Updated Q4 AI roadmap deck",
        f"Could you share the revised Q4 AI roadmap deck by {MONDAY} at 4:00 PM IST? "
        "Please include pilot milestones and the revised risk slide.",
        9, "high", "work", "Sarah needs the Q4 roadmap deck by 4:00 PM IST on Monday.",
        "Review the pilot milestones and risk slide before sharing the deck.",
    ),
    email(
        "email-faculty", "Prof. Meera Rao", "meera@example.com", "Faculty demo checklist",
        f"The project demo starts at 10:30 AM IST on {MONDAY} in Seminar Room B. "
        "Please bring a short architecture walkthrough and show a sourced answer and an email draft.",
        8, "high", "meeting", "The faculty panel wants an architecture walkthrough and a live MASS demo.",
        "Prepare a sourced assistant answer and a draft reply.",
    ),
    email(
        "email-finance", "Marcus Lee", "marcus@example.com", "November pilot budget review",
        "Finance has approved the current pilot budget. Please flag any additional model or hosting costs "
        "before the next review.",
        7, "medium", "follow_up", "The pilot budget is approved and new model or hosting costs need review.",
        "Add any expected hosting costs to the pilot risk notes.",
    ),
    email(
        "email-notes", "Aisha Khan", "aisha@example.com", "Workspace demo notes",
        "I uploaded the demo checklist to the team folder. The walkthrough should start with Inbox, "
        "then show the assistant's sources and the daily briefing.",
        6, "normal", "work", "Aisha shared the suggested demo sequence.",
        "Rehearse Inbox, assistant citations, and daily briefing.",
    ),
)


def event(id, title, description, day, start, end, location, attendee):
    return {
        "id": id,
        "userId": USER_ID,
        "title": title,
        "description": description,
        "startAt": at(day, *start),
        "endAt": at(day, *end),
        "timezone": WORKSPACE_TIMEZONE,
        "location": location,
        "type": "meeting",
        "status": "confirmed",
        "attendees": [attendee],
        "source": "internal",
        "createdAt": at(TODAY, 7),
        "updatedAt": at(TODAY, 7),
    }


EVENTS = (
    event(
        "event-demo", "Project Demo & Architecture Review",
        f"Faculty evaluation on {MONDAY} from 10:30 to 11:15 AM IST in Seminar Room B. "
        "Show RAG citations, the reply draft, and the daily briefing.",
        DEMO_DAY, (10, 30), (11, 15), "Seminar Room B",
        {"name": "Prof. Meera Rao", "email": "meera@example.com", "responseStatus": "accepted"},
    ),
    event(
        "event-rehearsal", "MASS demo rehearsal",
        "Rehearse the Inbox, assistant citations, and briefing at 2:00 PM IST with Aisha in Lab 3.",
        TODAY, (14, 0), (14, 30), "Lab 3",
        {"name": "Aisha Khan", "email": "aisha@example.com", "responseStatus": "accepted"},
    ),
)


def task(id, title, description, priority, due_date, status="pending"):
    return {
        "id": id,
        "userId": USER_ID,
        "title": title,
        "description": description,
        "priority": priority,
        "dueDate": due_date,
        "status": status,
        "source": "user",
        "createdAt": at(TODAY, 7),
        "updatedAt": at(TODAY, 7),
    }


TASKS = (
    task(
        "task-rag", "Complete RAG & LLM integration",
        "Verify a grounded chat answer, source citations, and key-free fallback before the faculty demo.",
        "high", at(DEMO_DAY, 9),
    ),
    task(
        "task-deck", "Review the Q4 roadmap deck",
        "Update the pilot milestones and risk slide for Sarah's Monday 4:00 PM IST deadline.",
        "urgent", at(DEMO_DAY, 15, 30),
    ),
    task(
        "task-checklist", "Publish the demo checklist",
        "Share the Inbox, assistant, and briefing walkthrough with Aisha.",
        "medium", at(TODAY, 12), "completed",
    ),
)

AUTOMATIONS = (
    {
        "id": "automation-briefing",
        "userId": USER_ID,
        "name": "Morning executive briefing",
        "description": "Demo configuration for a weekday digest of deadlines and meetings.",
        "status": "active",
        "trigger": "schedule",
        "actions": ["notify"],
        "conditions": [],
        "steps": [],
        "useRagContext": True,
        "createdAt": at(TODAY, 7),
        "updatedAt": at(TODAY, 7),
    },
)


def workspace_documents() -> list[dict[str, str]]:
    return [
        *(
            {
                "id": item["id"], "source": "email", "title": item["subject"],
                "timestamp": item["timestampValue"],
                "content": f'From {item["sender"]}: {item["body"]}',
            }
            for item in EMAILS
        ),
        *(
            {
                "id": item["id"], "source": "calendar", "title": item["title"],
                "timestamp": item["startAt"], "content": item["description"],
            }
            for item in EVENTS
        ),
        *(
            {
                "id": item["id"], "source": "task", "title": item["title"],
                "timestamp": item["dueDate"],
                "content": f'{item["status"].replace("_", " ").capitalize()}: {item["description"]}',
            }
            for item in TASKS
        ),
        {
            "id": "note-architecture", "source": "memory", "title": "MASS architecture and demo runbook",
            "timestamp": at(TODAY, 7, 30),
            "content": "Next.js calls FastAPI; Chroma retrieves workspace context and LangChain passes "
            "it to Groq. The demo uses synthetic data and holds email replies for review.",
        },
        {
            "id": "note-pilot", "source": "memory", "title": "Q4 pilot success criteria",
            "timestamp": at(TODAY, 7, 45),
            "content": "The Q4 pilot measures time saved on inbox triage, traceable citations, "
            "and approval coverage for external actions.",
        },
    ]

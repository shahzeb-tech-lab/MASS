"""In-memory activity from operations performed during the demo."""

from collections import deque
from threading import Lock
from uuid import uuid4

from ai.workspace import USER_ID, utc_now


_actions = deque(maxlen=100)
_drafts: dict[str, str] = {}
_lock = Lock()


def record_action(
    action_type: str,
    title: str,
    description: str,
    *,
    email_id: str | None = None,
    draft: str | None = None,
) -> dict:
    timestamp = utc_now()
    action = {
        "id": str(uuid4()),
        "userId": USER_ID,
        "type": action_type,
        "title": title,
        "description": description,
        "status": "completed",
        "createdAt": timestamp,
        "completedAt": timestamp,
    }
    with _lock:
        if email_id and draft is not None:
            action["metadata"] = {"emailId": email_id, "requiresApproval": True}
            _drafts[email_id] = draft
        _actions.appendleft(action)
    return action


def list_actions() -> list[dict]:
    with _lock:
        return list(_actions)


def email_drafts() -> dict[str, str]:
    with _lock:
        return _drafts.copy()

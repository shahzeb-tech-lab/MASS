"""
Milestone 2B integration test.

This test verifies that the Task, Email, and CalendarEvent models can work
together with the User model and persist correctly in PostgreSQL.

The test intentionally does not involve:
- FastAPI endpoints
- Gmail
- Google Calendar
- OAuth
- AI/LLM
- Redis/Celery

Those responsibilities belong to later milestones.

The test creates temporary database records, verifies ORM relationships and
JSONB persistence, then removes the test records so the development database
is left clean.
"""

import uuid
from datetime import datetime, timedelta, timezone

from sqlalchemy import select

from backend.core.database import SessionLocal
from database.models.calendar_event import CalendarEvent
from database.models.email import Email
from database.models.task import Task
from database.models.user import User
from database.models.user_preference import UserPreference


def test_milestone_2b_data_layer_integration():
    """
    Verify the complete 2B data-layer flow.

    Flow:
        User
          ├── Task
          ├── Email
          └── CalendarEvent

    The test also verifies that CalendarEvent.attendees survives a complete
    PostgreSQL JSONB write/read round-trip.
    """

    db = SessionLocal()

    # Keep references so cleanup can explicitly remove only the records
    # created by this test.
    user = None
    task = None
    email = None
    event = None

    try:
        # ---------------------------------------------------------------
        # 1. Create a temporary test user
        # ---------------------------------------------------------------
        #
        # A UUID-based email prevents collisions if this test is executed
        # multiple times against the same development database.
        user = User(
            email=f"milestone-2b-{uuid.uuid4()}@example.com",
            name="Milestone 2B Test User",
            timezone="Asia/Kolkata",
        )

        db.add(user)
        db.flush()

        # ---------------------------------------------------------------
        # 2. Create a task owned by the test user
        # ---------------------------------------------------------------
        task = Task(
            user_id=user.id,
            title="Milestone 2B Test Task",
            description="Integration test task",
            priority="high",
            source="user",
            status="pending",
            risk_level="low",
        )

        # ---------------------------------------------------------------
        # 3. Create an email owned by the same user
        # ---------------------------------------------------------------
        email = Email(
            user_id=user.id,
            external_id=f"test-email-{uuid.uuid4()}",
            sender="Test Sender",
            sender_email="sender@example.com",
            subject="Milestone 2B Test Email",
            preview="Integration test email preview",
            body="Integration test email body",
            timestamp=datetime.now(timezone.utc),
            unread=True,
            priority="normal",
            category="work",
            processing_status="pending",
            has_attachments=False,
            attachment_count=0,
            meeting_request=False,
            requires_approval=False,
        )

        # ---------------------------------------------------------------
        # 4. Create a calendar event owned by the same user
        # ---------------------------------------------------------------
        #
        # Attendees are stored as JSONB. This test intentionally uses the
        # same object shape expected by the frontend contract.
        event_start = datetime.now(timezone.utc) + timedelta(hours=1)
        event_end = event_start + timedelta(hours=1)

        event = CalendarEvent(
            user_id=user.id,
            title="Milestone 2B Test Meeting",
            description="Integration test calendar event",
            start_at=event_start,
            end_at=event_end,
            timezone="Asia/Kolkata",
            location="Online",
            type="meeting",
            status="confirmed",
            attendees=[
                {
                    "id": "attendee-1",
                    "name": "Test Attendee",
                    "email": "attendee@example.com",
                    "responseStatus": "accepted",
                }
            ],
            source="internal",
        )

        db.add_all([task, email, event])

        # Flush first so all ORM objects receive their database-generated
        # UUIDs before the transaction is committed.
        db.flush()

        # ---------------------------------------------------------------
        # 5. Verify IDs were generated
        # ---------------------------------------------------------------
        assert user.id is not None
        assert task.id is not None
        assert email.id is not None
        assert event.id is not None

        # ---------------------------------------------------------------
        # 6. Commit the complete data set
        # ---------------------------------------------------------------
        db.commit()

        # ---------------------------------------------------------------
        # 7. Read records back from PostgreSQL
        # ---------------------------------------------------------------
        #
        # Reading them again through SELECT verifies that persistence works,
        # rather than only proving that SQLAlchemy objects exist in memory.
        saved_user = db.scalar(
            select(User).where(User.id == user.id)
        )

        saved_task = db.scalar(
            select(Task).where(Task.id == task.id)
        )

        saved_email = db.scalar(
            select(Email).where(Email.id == email.id)
        )

        saved_event = db.scalar(
            select(CalendarEvent).where(CalendarEvent.id == event.id)
        )

        assert saved_user is not None
        assert saved_task is not None
        assert saved_email is not None
        assert saved_event is not None

        # ---------------------------------------------------------------
        # 8. Verify ownership relationships
        # ---------------------------------------------------------------
        assert saved_task.user.id == saved_user.id
        assert saved_email.user.id == saved_user.id
        assert saved_event.user.id == saved_user.id

        # ---------------------------------------------------------------
        # 9. Verify reverse User relationships
        # ---------------------------------------------------------------
        #
        # These relationship checks prove that the ORM mappings work in
        # both directions, not only through foreign-key columns.
        assert any(task_item.id == saved_task.id for task_item in saved_user.tasks)
        assert any(email_item.id == saved_email.id for email_item in saved_user.emails)
        assert any(event_item.id == saved_event.id for event_item in saved_user.calendar_events)

        # ---------------------------------------------------------------
        # 10. Verify CalendarEvent JSONB persistence
        # ---------------------------------------------------------------
        expected_attendee = {
            "id": "attendee-1",
            "name": "Test Attendee",
            "email": "attendee@example.com",
            "responseStatus": "accepted",
        }

        assert saved_event.attendees == [expected_attendee]

        # ---------------------------------------------------------------
        # 11. Verify important persisted values
        # ---------------------------------------------------------------
        assert saved_task.priority == "high"
        assert saved_task.status == "pending"
        assert saved_task.source == "user"

        assert saved_email.priority == "normal"
        assert saved_email.category == "work"
        assert saved_email.processing_status == "pending"

        assert saved_event.type == "meeting"
        assert saved_event.status == "confirmed"
        assert saved_event.source == "internal"

    finally:
        # ---------------------------------------------------------------
        # 12. Clean up test data
        # ---------------------------------------------------------------
        #
        # Cleanup is performed inside the same test so running the
        # integration test does not leave permanent development data.
        #
        # Delete dependent records first because they contain foreign keys
        # pointing to the user.
        if event is not None:
            db.delete(event)

        if email is not None:
            db.delete(email)

        if task is not None:
            db.delete(task)

        if user is not None:
            db.delete(user)

        db.commit()
        db.close()
def test_milestone_2b_database_constraints():
    """
    Verify important PostgreSQL-level constraints for the 2B data layer.

    This test focuses only on constraints that are already part of the
    locked database design:
    - foreign-key ownership
    - required task fields
    - required email fields
    - required calendar-event fields

    Each intentionally invalid INSERT runs inside its own SAVEPOINT.
    This is important because a PostgreSQL IntegrityError marks the current
    transaction as failed. Using a nested transaction allows the failed
    operation to be rolled back without losing the valid test user.

    Business-value validation such as allowed priority/status values will
    be handled later at the service/API layer and is intentionally not
    introduced as a database constraint here.
    """

    from sqlalchemy.exc import IntegrityError

    db = SessionLocal()
    user = None

    try:
        # ---------------------------------------------------------------
        # 1. Foreign-key ownership constraint
        # ---------------------------------------------------------------
        #
        # A task cannot belong to a user that does not exist.
        #
        # The invalid INSERT is isolated inside a SAVEPOINT so that its
        # failure does not invalidate the surrounding transaction.
        savepoint = db.begin_nested()

        invalid_task = Task(
            user_id=uuid.uuid4(),
            title="Invalid Ownership Test",
            priority="medium",
            source="user",
            status="pending",
            risk_level="low",
        )

        db.add(invalid_task)

        try:
            db.flush()
        except IntegrityError:
            savepoint.rollback()
        else:
            savepoint.rollback()
            assert False, (
                "Database accepted a task with an invalid user_id"
            )

        # ---------------------------------------------------------------
        # 2. Create a valid test user
        # ---------------------------------------------------------------
        #
        # This user belongs to the outer transaction and should survive
        # all subsequent SAVEPOINT rollbacks.
        user = User(
            email=f"constraint-test-{uuid.uuid4()}@example.com",
            name="Constraint Test User",
            timezone="Asia/Kolkata",
        )

        db.add(user)
        db.flush()

        # ---------------------------------------------------------------
        # 3. Required Task title constraint
        # ---------------------------------------------------------------
        #
        # `tasks.title` is nullable=False in the locked schema.
        savepoint = db.begin_nested()

        invalid_task = Task(
            user_id=user.id,
            title=None,
            priority="medium",
            source="user",
            status="pending",
            risk_level="low",
        )

        db.add(invalid_task)

        try:
            db.flush()
        except IntegrityError:
            savepoint.rollback()
        else:
            savepoint.rollback()
            assert False, (
                "Database accepted a task without a title"
            )

        # ---------------------------------------------------------------
        # 4. Required Email sender constraint
        # ---------------------------------------------------------------
        #
        # `emails.sender` is nullable=False in the locked schema.
        savepoint = db.begin_nested()

        invalid_email = Email(
            user_id=user.id,
            sender=None,
            subject="Constraint Test Email",
            timestamp=datetime.now(timezone.utc),
        )

        db.add(invalid_email)

        try:
            db.flush()
        except IntegrityError:
            savepoint.rollback()
        else:
            savepoint.rollback()
            assert False, (
                "Database accepted an email without a sender"
            )

        # ---------------------------------------------------------------
        # 5. Required CalendarEvent time constraints
        # ---------------------------------------------------------------
        #
        # Both `start_at` and `end_at` are nullable=False.
        savepoint = db.begin_nested()

        invalid_event = CalendarEvent(
            user_id=user.id,
            title="Invalid Calendar Event",
            start_at=None,
            end_at=None,
            type="meeting",
            status="confirmed",
            attendees=[],
            source="internal",
        )

        db.add(invalid_event)

        try:
            db.flush()
        except IntegrityError:
            savepoint.rollback()
        else:
            savepoint.rollback()
            assert False, (
                "Database accepted a calendar event without start/end time"
            )

    finally:
        # ---------------------------------------------------------------
        # 6. Clean up the valid test user
        # ---------------------------------------------------------------
        #
        # All intentionally invalid records were already rolled back to
        # their SAVEPOINTs, so only the valid test user remains.
        if user is not None:
            db.delete(user)

        db.commit()
        db.close()
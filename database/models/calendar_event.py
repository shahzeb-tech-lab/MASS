import uuid
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database.base import Base


if TYPE_CHECKING:
    from database.models.user import User


class CalendarEvent(Base):
    """
    Stores a calendar event belonging to a specific user.

    This model represents the calendar data layer only. It does not call
    Google Calendar or perform scheduling/free-slot logic itself.

    Future Calendar Agent and Google Calendar integration code will use
    this table to persist and process calendar events.

    `user_id` establishes ownership of the event. Future API/service code
    must always enforce this ownership before allowing a user to read,
    update, or delete an event.

    The `attendees` field uses PostgreSQL JSONB because the frontend already
    expects attendees as an array of attendee objects. A separate attendee
    table is intentionally deferred until there is a confirmed requirement
    for relational attendee-level operations.
    """

    __tablename__ = "calendar_events"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id"),
        nullable=False,
        index=True,
    )

    # ORM relationship to the owning user. The database-level ownership
    # boundary is enforced by `calendar_events.user_id -> users.id`.
    user: Mapped["User"] = relationship(
        back_populates="calendar_events",
    )

    title: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    start_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        index=True,
    )

    end_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        index=True,
    )

    timezone: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    location: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )

    type: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        default="meeting",
    )

    status: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        default="confirmed",
    )

    # JSONB stores the attendee array in PostgreSQL while preserving the
    # frontend contract. Validation of the attendee object structure will
    # be handled later at the API/service layer.
    attendees: Mapped[list] = mapped_column(
        JSONB,
        nullable=False,
        default=list,
    )

    # `calendar_id` is reserved for the external Google Calendar identifier.
    # It remains nullable because internal events may not have an external
    # calendar mapping yet.
    calendar_id: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    source: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="internal",
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=datetime.utcnow,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )
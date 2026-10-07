import uuid
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import DateTime, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database.base import Base

if TYPE_CHECKING:
    from database.models.task import Task
    from database.models.user_preference import UserPreference
    from database.models.email import Email
    from database.models.calendar_event import CalendarEvent


class User(Base):
    """
    Represents the application's user/account identity.

    This model owns the one-to-one UserPreference relationship and the
    one-to-many Task relationship. The actual foreign keys live on the
    dependent tables (`user_preferences.user_id` and `tasks.user_id`).

    TYPE_CHECKING imports are retained only for static type checking.
    SQLAlchemy resolves relationship class names at runtime through the
    imported model registry, so the application/Alembic startup path must
    import all related model modules before mapper configuration.
    """

    __tablename__ = "users"

    # UUID keeps user identifiers globally unique and consistent with
    # the project's current database architecture.
    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    # Email uniquely identifies an account at the database level.
    email: Mapped[str] = mapped_column(
        String(255),
        unique=True,
        nullable=False,
    )

    # Display/account name.
    name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    # Optional profile image URL.
    avatar_url: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )

    # User's primary timezone, used later by scheduling and date/time
    # related services.
    timezone: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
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

    # One user has at most one preference record.
    # The actual one-to-one constraint is enforced by the unique
    # `user_preferences.user_id` column.
    preferences: Mapped["UserPreference | None"] = relationship(
        back_populates="user",
        uselist=False,
    )

    # One user can own many tasks.
    # The corresponding foreign key is `tasks.user_id -> users.id`.
    tasks: Mapped[list["Task"]] = relationship(
        back_populates="user",
    )
        # One user can own many emails. The corresponding database-level
    # relationship is `emails.user_id -> users.id`.
    emails: Mapped[list["Email"]] = relationship(
        back_populates="user",
    )
        # One user can own many calendar events. The corresponding database-level
    # relationship is `calendar_events.user_id -> users.id`.
    #
    # Scheduling and free-slot calculations are intentionally kept outside
    # the ORM model and will be implemented later by the Calendar service.
    calendar_events: Mapped[list["CalendarEvent"]] = relationship(
        back_populates="user",
    )
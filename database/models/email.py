import uuid
from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import Boolean, DateTime, Integer, String, Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database.base import Base


if TYPE_CHECKING:
    from database.models.user import User


class Email(Base):
    """
    Stores email data belonging to a specific user.

    The model represents the backend email data layer only. It does not
    connect to Gmail or perform email processing itself. Future Gmail
    integration and Email Agent services will use this table to persist
    synchronized and processed email information.

    `user_id` establishes ownership of an email. Future API/service code
    must always verify this ownership before allowing a user to read,
    update, or process an email.

    Processing-related fields are intentionally kept in this model because
    the project architecture expects incoming emails to move through an
    asynchronous processing pipeline before AI classification/action.
    """

    __tablename__ = "emails"

    # UUID keeps email identifiers consistent with the existing project
    # data-layer models and avoids coupling internal IDs to an external
    # Gmail message identifier.
    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    # Every email belongs to exactly one application user.
    # This foreign key creates the database-level ownership boundary.
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id"),
        nullable=False,
        index=True,
    )

    # ORM navigation from an email back to its owning user.
    user: Mapped["User"] = relationship(
        back_populates="emails",
    )

    # External provider identifier, such as a Gmail message ID.
    #
    # It is optional at this stage because the current Milestone 2B scope
    # does not implement Gmail synchronization yet.
    external_id: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    # Sender display information.
    sender: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    # RFC-style email address can be longer than a normal short string,
    # therefore 320 characters is used as a safe storage limit.
    sender_email: Mapped[str | None] = mapped_column(
        String(320),
        nullable=True,
    )

    # Email subject is required because it is core inbox metadata.
    subject: Mapped[str] = mapped_column(
        String(500),
        nullable=False,
    )

    # Preview and full body are optional because an email record may be
    # synchronized before its complete content is available.
    preview: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    body: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    # Original email timestamp. Timezone-aware storage is important because
    # emails can originate from users/services operating in different
    # timezones.
    timestamp: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        index=True,
    )

    # Inbox read/unread state.
    unread: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    # Current frontend-supported priority values:
    # high, medium, normal
    priority: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="normal",
        index=True,
    )

    # Current frontend-supported classification categories:
    # work, personal, meeting, follow_up, notification, other
    category: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        default="other",
    )

    # Tracks the backend processing lifecycle independently from the
    # classification/category fields.
    #
    # Proposed current lifecycle:
    # pending -> processing -> processed
    #                    \-> failed
    #
    # This is useful for the future event-driven email pipeline without
    # requiring the AI/Gmail integration to exist in Milestone 2B.
    processing_status: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        default="pending",
        index=True,
    )

    # Attachment metadata is stored directly because the current project
    # scope only needs attachment presence/count, not an attachment entity.
    has_attachments: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=False,
    )

    attachment_count: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=0,
    )

    # Indicates whether the email appears related to a meeting request.
    # Future Email Agent logic can populate this field after classification.
    meeting_request: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=False,
    )

    # Indicates that an action involving this email may require approval.
    # The actual Permission Engine is intentionally outside Milestone 2B.
    requires_approval: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=False,
    )

    # AI-generated fields remain optional because AI processing is not part
    # of the current database-layer milestone.
    ai_summary: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    recommended_action: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    # These timestamps track the application's own email-record lifecycle,
    # which is different from the original email's `timestamp` field.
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
from datetime import UTC, datetime
import uuid

from sqlalchemy import String, func, select, or_
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from typing import Any

from app.models.models import PriorityEnum, TicketStatusEnum, Tickets, Users


class TicketRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_latest_ticket_code_by_prefix(self, prefix: str) -> str | None:
        stmt = (
            select(Tickets.ticket_code)
            .where(Tickets.ticket_code.like(f"{prefix}%"))
            .order_by(func.length(Tickets.ticket_code).desc(), Tickets.ticket_code.desc())
            .limit(1)
        )
        return self.db.scalar(stmt)


    def get_all_ticket_by_user(
            self, 
            user_id: uuid.UUID,
            status: TicketStatusEnum | None,
            search: str | None,
            )-> list[dict[str, Any]]:
        stmt = (select(
                Tickets,
                Users.full_name.label("creator_name")
            ).join(Users, Tickets.created_by == Users.id)
            .where(Tickets.created_by == user_id)
            )

        if status is not None:
            stmt = stmt.where(Tickets.status == status)

        if search:
            pattern = f"%{search.strip()}%"
            stmt = stmt.where(
                or_(
                    Tickets.title.ilike(pattern),
                    Tickets.description.ilike(pattern),
                    Tickets.ticket_code.ilike(pattern),
                    Tickets.priority.ilike(pattern)
                )
            )

        stmt = stmt.order_by(Tickets.created_at.desc())

        return self.db.execute(stmt).all()

    def count_by_user(self, user_id: uuid.UUID) -> int:
        stmt = select(func.count()).select_from(Tickets).where(Tickets.created_by == user_id)
        return int(self.db.scalar(stmt) or 0)

    def create(
        self,
        ticket_code: str,
        title: str,
        description: str,
        priority: PriorityEnum,
        created_by: uuid.UUID,
        status: TicketStatusEnum = TicketStatusEnum.OPEN,
        id: uuid.UUID | None = None,
        created_at: datetime | None = None,
        updated_at: datetime | None = None,
    ) -> Tickets:
        now = datetime.now(UTC)
        ticket = Tickets(
            id=id or uuid.uuid4(),
            ticket_code=ticket_code,
            title=title,
            description=description,
            status=status,
            priority=priority,
            created_by=created_by,
            created_at=created_at or now,
            updated_at=updated_at or now,
        )

        self.db.add(ticket)
        try:
            self.db.commit()
        except SQLAlchemyError:
            self.db.rollback()
            raise
        self.db.refresh(ticket)
        return ticket

    def get_by_id(self, ticket_id: uuid.UUID) -> Tickets | None:
        stmt = select(Tickets).where(Tickets.id == ticket_id)
        return self.db.scalar(stmt)

    def update_status(
            self, 
            updated_status: TicketStatusEnum,
            ticket: Tickets
    ) -> Tickets | None:
        ticket.status = updated_status
        ticket.updated_at = datetime.now(UTC)
        try:
            self.db.commit()
        except SQLAlchemyError:
            self.db.rollback()
            raise
        self.db.refresh(ticket)
        return ticket


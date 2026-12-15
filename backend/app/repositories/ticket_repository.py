from datetime import datetime
import uuid

from sqlalchemy import func, select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session, joinedload

from app.models.models import Tickets, TicketStatusEnum, PriorityEnum

class TicketRepository:

    def __init__(self, db:Session) -> None:
        self.db = db

    def create(
            self,
            id: uuid.UUID,
            title: int,
            description: str,
            status: TicketStatusEnum,
            priority: PriorityEnum,
            created_by: uuid.UUID,
            created_at: datetime,
            updated_at: datetime
            ) -> Tickets:
        ticket = Tickets(
            id = id,
            title = title,
            description = description,
            status = status,
            priority = priority,
            created_by=created_by,
            created_at=created_at,
            updated_at=updated_at,
        )

        self.db.add(ticket)
        try:
            self.db.commit()
        except SQLAlchemyError:
            self.db.rollback()
            raise
        self.db.refresh()
        return ticket


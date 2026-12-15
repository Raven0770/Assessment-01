import uuid

from app.models.models import TicketStatusEnum, PriorityEnum, Tickets
from datetime import datetime

from sqlmodel import SQLModel, Field


class TicketBase(SQLModel):
    title: str = Field(min_length=10, max_length=120)
    description: str = Field(min_length=10, max_length=5000)
    priority: PriorityEnum = Field(default=PriorityEnum.MEDIUM)
    status: TicketStatusEnum = Field(default=TicketStatusEnum.OPEN)

class TicketCreate(TicketBase):
    pass
    

class TicketUpdate(TicketBase):
    title: str | None = Field(default=None, max_length=120)
    description: str | None
    status: TicketStatusEnum | None
    priority: PriorityEnum | None

class TicketResponse(SQLModel):
    id: uuid.UUID
    ticket_code: str
    created_by: uuid.UUID
    created_at: datetime
    updated_at: datetime

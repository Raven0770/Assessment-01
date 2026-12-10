import uuid

from app.models.models import TicketStatus, PriorityEnum, Tickets
from datetime import datetime

from pydantic import BaseModel, Field


class TicketCreate(BaseModel):
    ticket_code: str = Field(min_length=10, max_length=20)
    title: str = Field(min_length=10, max_length=120)
    description: str = Field(min_length=10, max_length=5000)


class TicketUpdate(BaseModel):
    ticket_code: str = Field(min_length=10, max_length=20)
    title: str = Field(min_length=10, max_length=120)
    description: str = Field(min_length=10, max_length=5000)

class TicketStatusUpdate(BaseModel):
    status: TicketStatus

class TicketResponse(BaseModel):
    id: str
    ticket_code: str
    title: str
    description: str
    status: TicketStatus
    priority: PriorityEnum
    created_by: datetime
    created_at: datetime
import uuid

from fastapi import HTTPException, status

from app.models.models import Tickets
from app.repositories.ticket_repository import TicketRepository
from app.repositories.user_repository import UserRepository
from app.schemas.ticket import TicketCreate



class TicketService:
    def __init__(self,
                 ticket_repo: TicketRepository,
                 user_repo: UserRepository 
                )->None:
        self.user_repo = user_repo
        self.ticket_repo = ticket_repo

    def create_ticket(self, user_id: uuid.UUID, payload: TicketCreate) -> Tickets:
        return self.ticket_repo.create(
            
        )








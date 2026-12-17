from fastapi import APIRouter, Depends, status

from app.models.models import Tickets, Users
from app.routers.dependency import get_current_user, get_ticket_service
from app.schemas.ticket import TicketCreate, TicketResponse, TicketResponseList
from app.services.ticket_service import TicketService

router = APIRouter(prefix="/api/v1/tickets", tags=["ticket"])


@router.post(
    "",
    response_model=TicketResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_ticket(
    payload: TicketCreate,
    current_user: Users = Depends(get_current_user),
    ticket_service: TicketService = Depends(get_ticket_service),
) -> Tickets:
    return ticket_service.create_ticket(user_id=current_user.id, payload=payload)



@router.get(
    "",
    response_model=TicketResponseList,
    status_code=status.HTTP_200,
)
def list_tickets(
    current_user: Users = Depends(get_current_user)
)-> TicketResponseList:
    pass
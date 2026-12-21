import uuid

from fastapi import APIRouter, Depends, status, Query

from app.models.models import Tickets, Users
from app.routers.dependency import get_current_user, get_ticket_service
from app.schemas.ticket import TicketCreate, TicketResponse, TicketResponseList, TicketStatusUpdate
from app.services.ticket_service import TicketService
from app.models.models import TicketStatusEnum


router = APIRouter(prefix="/api/v1", tags=["tickets"])


@router.post(
    "/tickets",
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
    "/tickets",
    response_model=TicketResponseList,
    status_code=status.HTTP_200_OK,
)
def list_tickets(
    status: TicketStatusEnum | None = None,
    search: str = Query(default=None), 
    current_user: Users = Depends(get_current_user),
    ticket_service: TicketService = Depends(get_ticket_service)
)-> TicketResponseList:
    result = ticket_service.get_all_ticket_by_user_id(
        user_id=current_user.id,
        search=search, 
        status=status
        )
    return result



@router.patch(
    "/tickets/{ticket_id}/status",
    response_model=TicketResponse,
    status_code=status.HTTP_200_OK,
)
def update_ticket_status(
    ticket_id: uuid.UUID,
    payload: TicketStatusUpdate,
    current_user: Users = Depends(get_current_user),
    ticket_service: TicketService = Depends(get_ticket_service)
)->TicketResponse:
    return ticket_service.update_ticket_status(
        ticket_id = ticket_id,
        updated_status = payload.status,
        user_id = current_user.id 
    )

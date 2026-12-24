import uuid

from fastapi.security import OAuth2PasswordBearer
import jwt
from fastapi import Depends, HTTPException, Request, status
from sqlalchemy.orm import Session


from app.core.config import settings
from app.core.security import decode_access_token, oauth2_scheme
from app.db.session import get_session
from app.models.models import Users
from app.repositories.ticket_repository import TicketRepository
from app.repositories.user_repository import UserRepository
from app.services.auth_service import AuthService
from app.services.ticket_service import TicketService


def get_user_repository(db: Session = Depends(get_session)) -> UserRepository:
    return UserRepository(db)


def get_ticket_repository(db: Session = Depends(get_session)) -> TicketRepository:
    return TicketRepository(db)


def get_auth_service(
    user_repository: UserRepository = Depends(get_user_repository),
) -> AuthService:
    return AuthService(user_repository)


def get_ticket_service(
    ticket_repository: TicketRepository = Depends(get_ticket_repository),
    user_repository: UserRepository = Depends(get_user_repository),
) -> TicketService:
    return TicketService(ticket_repository, user_repository)



def get_current_user(
    token: str = Depends(oauth2_scheme),
    user_repository: UserRepository = Depends(get_user_repository),
) -> Users:
   
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired token",
        headers={"WWW-Authenticate": "Bearer"},
    )

    if not token:
        raise credentials_exception

    try:
        payload = decode_access_token(token)
        user_id = uuid.UUID(str(payload.get("sub")))
        # print("===================",user_id)
    except jwt.InvalidTokenError:
        raise credentials_exception

    user = user_repository.get_by_id(user_id)
    if user is None:
        raise credentials_exception

    # print(user)
    return user
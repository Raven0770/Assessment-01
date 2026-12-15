from sqlalchemy.orm import Session
from fastapi import Depends
from app.repositories.user_repository import UserRepository
from app.db.session import get_session
from app.services.auth_service import AuthService


def get_user_repository(db: Session = Depends(get_session)) -> UserRepository:
    return UserRepository(db)

def get_auth_service(
    user_repository: UserRepository = Depends(get_user_repository),
) -> AuthService:
    return AuthService(user_repository)


from fastapi import HTTPException, status

from app.repositories.user_repository import UserRepository
from app.models.models import Users
from app.core.security import hash_password, verify_password


class AuthService:
    def __init__(self, user_repo:UserRepository) -> None:
        self.user_repo = user_repo

    def register_user(
        self,
        email: str,
        password: str,
        full_name: str | None = None
    ) -> Users:
        if self.user_repo.get_by_email(email) is not None:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email Already Registered"
                )

        if full_name is not None:
            normalized_email = email.strip().lower()
            if self.user_repo.get_by_email(normalized_email) is not None:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Email already taken",
                )

        hashed = hash_password(password)

        return self.user_repo.create(
            email = email,
            hashed_password = hashed,
            full_name = full_name,
        )    
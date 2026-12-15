

from fastapi import HTTPException, status

from app.repositories.user_repository import UserRepository
from app.models.models import Users
from app.core.security import hash_password, verify_password


class AuthService:
    def __init__(self, user_repository:UserRepository) -> None:
        self.user_repository = user_repository

    def register_user(
        self,
        email: str,
        password: str,
        full_name: str | None = None
    ) -> Users:
        if self.user_repository.get_by_email(email) is not None:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email Already Registered"
                )

        if full_name is not None:
            normalized_email = email.strip().lower()
            if self.user_repository.get_by_email(normalized_email) is not None:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Email already taken",
                )

        hashed = hash_password(password)

        return self.user_repository.create(
            email = email,
            hashed_password = hashed,
            full_name = full_name,
        )


    def authenticate_user(self, email: str, password: str) -> Users:
        user = self.user_repository.get_by_email(email)
        if user is None or not verify_password(password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )
        return user


    
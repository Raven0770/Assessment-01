from sqlalchemy import func, select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session, joinedload
from datetime import datetime
import uuid

from app.models.models import Users

class UserRepository:
    def __init__(self, db:Session):
        self.db = Session

    def create(self,
               id: uuid.UUID,
               full_name: str,
               email: str,
               hashed_password: str,
               created_at: datetime
               ) -> Users:
        user = Users(
            id = id,
            full_name = full_name,
            email = email,
            hashed_password=hashed_password,
            created_at=created_at   
        )

        self.db.add(user)

        try:
            self.db.commit()
        except SQLAlchemyError:
            self.db.rollback()
            raise
        finally:
            self.db.refresh()

        return user
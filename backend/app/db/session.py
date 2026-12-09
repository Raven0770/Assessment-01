
#* SQLAlchemy engine & SessionLocal dependency
from collections.abc import Generator
from sqlmodel import Session, create_engine
from app.core.config import settings

engine = create_engine(
    settings.database_url,
    pool_pre_ping=True,
    pool_size=5
)

def get_session():
    with Session(engine) as session:
        yield session
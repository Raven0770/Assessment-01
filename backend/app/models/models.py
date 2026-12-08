from datetime import UTC, datetime
from sqlmodel import Field, SQLModel
import uuid


class Users(SQLModel, table=True):
        __tablename__ = "users"

        id: int = Field(default=None, primary_key=True)
        full_name : str = Field(max_length=100, nullable=False)
        email: str = Field(nullable=False, unique=True)
        hashed_password: str = Field(nullable=False)



class Tickets(SQLModel):
    __tablename__ = "tickets"

    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    ticket_code: str = Field(unique=True, nullable=False, max_length=20)
    title: str = Field(nullable=False, max_length=120)
    description : str = Field(nullable=False)
    status : str = Field(default="open", nullable=False)
    priority : str = Field(default='medium', nullable=False)
    created_by : str = Field(nullable=False)
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    updated_at : datetime = Field(default_factory=lambda: datetime.now(UTC))

"""
Column	Type	Constraints
id	UUID or SERIAL	PRIMARY KEY
ticket_code	VARCHAR(20)	UNIQUE NOT NULL (Format: TKT-YYYY-<4-digit-seq>, e.g., TKT-2026-0001)
title	VARCHAR(120)	NOT NULL
description	TEXT	NOT NULL
status	VARCHAR(20)	NOT NULL DEFAULT 'OPEN' (OPEN, IN_PROGRESS, RESOLVED)
priority	VARCHAR(10)	NOT NULL DEFAULT 'MEDIUM' (LOW, MEDIUM, HIGH)
created_by	UUID or INT	NOT NULL REFERENCES users(id) ON DELETE CASCADE
created_at	TIMESTAMPTZ	NOT NULL DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL DEFAULT NOW()
"""
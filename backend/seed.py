
# * Script to populate initial test users and tickets

from sqlmodel import Session, select

from app.core.security import hash_password
from app.db.session import engine
from app.models.models import PriorityEnum, TicketStatusEnum, Tickets, Users
from app.repositories.ticket_repository import TicketRepository
from app.repositories.user_repository import UserRepository
from app.schemas.ticket import TicketCreate
from app.services.ticket_service import TicketService

sample_users = [
    {
        "full_name": "Alice",
        "email": "alice@company.com",
        "password": "password123",
    },
    {
        "full_name": "Bob",
        "email": "bob@company.com",
        "password": "password123",
    },
]

sample_tickets_by_email: dict[str, list[dict]] = {
    "alice@company.com": [
        {
            "title": "Test title 1 for alice",
            "description": "Test Description 1",
            "priority": PriorityEnum.HIGH,
            "status": TicketStatusEnum.OPEN,
        },
        {
            "title": "Test title 2 for alice",
            "description": "Test Description 2",
            "priority": PriorityEnum.LOW,
            "status": TicketStatusEnum.IN_PROGRESS,
        },
        {
            "title": "Test title 3 for alice",
            "description": "Test Description 3",
            "priority": PriorityEnum.MEDIUM,
            "status": TicketStatusEnum.CLOSED,
        },
    ],
    "bob@company.com": [
        {
            "title": "Test title 1 for bob",
            "description": "Test Description 4",
            "priority": PriorityEnum.HIGH,
            "status": TicketStatusEnum.OPEN,
        },
        {
            "title": "Test title 2 for bob",
            "description": "Test Description 5",
            "priority": PriorityEnum.LOW,
            "status": TicketStatusEnum.IN_PROGRESS,
        },
        {
            "title": "Test title 3 for bob",
            "description": "Test Description 6",
            "priority": PriorityEnum.MEDIUM,
            "status": TicketStatusEnum.CLOSED,
        },
    ],
}


def seed_db(session: Session | None = None) -> None:
    owns_session = session is None
    active_session = session or Session(engine)

    try:
        user_repo = UserRepository(active_session)
        ticket_repo = TicketRepository(active_session)
        ticket_service = TicketService(ticket_repo=ticket_repo, user_repo=user_repo)

        users_by_email: dict[str, Users] = {}
        for record in sample_users:
            email = record["email"]
            existing_user = user_repo.get_by_email(email)
            if existing_user is None:
                existing_user = user_repo.create(
                    full_name=record["full_name"],
                    email=email,
                    hashed_password=hash_password(record["password"]),
                )
            users_by_email[email] = existing_user

        for email, ticket_specs in sample_tickets_by_email.items():
            user = users_by_email[email]
            if ticket_repo.count_by_user(user.id) >= len(ticket_specs):
                continue

            for spec in ticket_specs:
                payload = TicketCreate(
                    title=spec["title"],
                    description=spec["description"],
                    priority=spec["priority"],
                )
                ticket_service.create_ticket(
                    user_id=user.id,
                    payload=payload,
                    ticket_status=spec["status"],
                )

        tickets = active_session.exec(select(Tickets).order_by(Tickets.ticket_code)).all()
        print(tickets)
    finally:
        if owns_session:
            active_session.close()


if __name__ == "__main__":
    print("Executing seed script...")
    seed_db()


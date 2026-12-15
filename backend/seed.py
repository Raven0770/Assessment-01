
# * Script to populate initial test users and tickets

from app.db.session import engine
from app.models.models import Users
from sqlmodel import Session, select
from app.core.security import hash_password

sample_users = [
    {
        "full_name": "Aice1", 
        "email": "alice@company.com",
        "hashed_password": "12345678",
    },
    {
        "full_name": "Bob1", 
        "email": "bob@company.com",
        "hashed_password": "12345678",
    }
]

def seed_db(data: list[dict]):
    with Session(engine) as session:
        for record in data:
            user = Users(
                full_name=record.get("full_name"),
                email=record.get("email"),
                hashed_password=hash_password(record.get("hashed_password"))
            )
            print(user)
            session.add(user)
        session.commit()
        print("Users inserted successfully!")

        users = session.exec(select(Users)).all()
        print("Users in database:", users)


if __name__ == "__main__":
    print("Executing seed script...")
    seed_db(sample_users)


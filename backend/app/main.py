
# * FastAPI init, CORS middleware, custom header middleware, routers

from fastapi import FastAPI
from app.routers import auth, ticket
from app.core.config import settings
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.trusted_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH"],
    allow_headers=[
        "Content-Type",
        "X-Portal-Source",
        "X-Request-Timestamp"
    ]
)

app.include_router(auth.router)
app.include_router(ticket.router)


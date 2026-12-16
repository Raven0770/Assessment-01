
# * FastAPI init, CORS middleware, custom header middleware, routers

from fastapi import FastAPI
from app.routers import auth, ticket

app = FastAPI()

app.include_router(auth.router)
app.include_router(ticket.router)


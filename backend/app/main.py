
# * FastAPI init, CORS middleware, custom header middleware, routers

from fastapi import FastAPI
from app.routers.api.v1 import auth

app = FastAPI()

app.include_router(auth.router)
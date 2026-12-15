
# * FastAPI init, CORS middleware, custom header middleware, routers

from fastapi import FastAPI
from app.routers.api.v1 import auth

app = FastAPI()

app.include_router(auth.router, prefix="/auth", tags=["auth"])


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q} 

# * FastAPI init, CORS middleware, custom header middleware, routers

from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q}


from core.config import settings

print(settings.database_url)

# * FastAPI init, CORS middleware, custom header middleware, routers

from fastapi import FastAPI, Request, Response
from app.routers import auth, ticket
from app.core.config import settings
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.trusted_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH"],
    allow_headers=[
        "Authorization",
        "Content-Type",
        "X-Portal-Source",
        "X-Request-Timestamp"
    ]
)

@app.middleware("http")
async def add_assessment_client_header(request: Request, call_next) -> Response:
    # if request.headers.get('x-portal-source') != 'Web-Client':
    #      return JSONResponse(content={"error": "ERR_MISSING_PORTAL_HEADER"}  , status_code=400)
    response = await call_next(request)
    response.headers["X-Assessment-Client"] = "Intern-Portal-v1"
    return response




app.include_router(auth.router)
app.include_router(ticket.router)

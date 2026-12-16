from fastapi import APIRouter, Depends, Request, Response, status


router = APIRouter(prefix="/api/v1/tickets", tags=["ticket"])

"""@router.get(
    "/",
)"""
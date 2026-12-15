
# * Password hashing (bcrypt/passlib) & JWT encode/decode

import uuid

from pwdlib import PasswordHash
from app.core.config import settings
import secrets
from jwt import encode as jwt_encode, decode as jwt_decode
from jwt.exceptions import InvalidTokenError
from pydantic import BaseModel
from datetime import datetime, UTC, timedelta
from app.schemas.auth import UserResponse

class Token(BaseModel):
    access_token: str
    token_type: str

# Secret key
def generate_secret_key():
    print(secrets.token_urlsafe(32))

# Hash Password
password_hash = PasswordHash.recommended()

def hash_password(password):
    return password_hash.hash(password)

def verify_password(plain_password, hashed_password):
    return password_hash.verify(plain_password, hashed_password)



# JWT Access Token
def create_access_token(subject: str, expires_delta: int | None = None) -> str:
    expire = datetime.now(UTC) + (expires_delta or timedelta(minutes=settings.jwt_token_expire_minutes))
    payload: dict = {
        "sub": subject,
        "exp": expire,
        "jti": str(uuid.uuid4())
    }
    return jwt_encode(payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm)


def decode_access_token(token: str) -> dict:
    payload = jwt_decode(
        token,
        settings.jwt_secret_key,
        algorithms=[settings.jwt_algorithm]
    )
    return payload.get("sub")

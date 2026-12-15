
# * Password hashing (bcrypt/passlib) & JWT encode/decode
from pwdlib import PasswordHash
from app.core.config import settings
import secrets
import jwt
from pydantic import BaseModel
from datetime import datetime, timedelta, UTC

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
# def create_access_token(data: dict, expires_delta: timedelta | None = None):
#     to_encode = data.copy()
#     if expires_delta:
#         expire = datetime.now(UTC) + expires_delta
#     else:
#         expire = datetime.now(UTC) + timedelta(minutes=15)
#     to_encode.update({"exp": expire})
#     encoded_jwt = jwt.encode(to_encode, settings.jwt_secret_key, algorithm=settings.algorithm)
#     return encoded_jwt

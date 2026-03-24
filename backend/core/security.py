from passlib.context import CryptContext
from datetime import datetime, timedelta
import jwt
from .config import settings

# This tells passlib to use bcrypt
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str):
    # Bcrypt has a 72-byte limit. 
    # We truncate it to 72 characters to prevent the ValueError.
    safe_password = password[:72] if password else ""
    return pwd_context.hash(safe_password)

def verify_password(plain_password, hashed_password):
    # We also truncate during verification to match
    safe_password = plain_password[:72] if plain_password else ""
    return pwd_context.verify(safe_password, hashed_password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
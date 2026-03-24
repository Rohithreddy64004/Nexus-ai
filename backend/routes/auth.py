from fastapi import APIRouter, HTTPException, status, Depends
from fastapi.security import OAuth2PasswordBearer
import jwt
from models.user import UserCreate
from core.security import hash_password, verify_password, create_access_token
from core.database import db
from core.config import settings
from datetime import datetime

router = APIRouter()

# --- NEW: Security Setup ---
# This tells FastAPI to look for a "Bearer <token>" in the Authorization header
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login")

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        # Decode the JWT token using your Secret Key
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except Exception:
        raise credentials_exception

    # Find the user in MongoDB Atlas
    user = await db["users"].find_one({"email": email})
    if user is None:
        raise credentials_exception
    
    return user
# --- End of Security Setup ---

@router.post("/register")
async def register(user: UserCreate):
    # 1. Check if the user email already exists in MongoDB
    existing_user = await db["users"].find_one({"email": user.email})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )

    # 2. Prepare user data
    user_dict = {
        "username": user.username,
        "email": user.email,
        "hashed_password": hash_password(user.password),
        "created_at": datetime.utcnow(),
        "is_active": True
    }

    # 3. Insert into the 'users' collection
    try:
        new_user = await db["users"].insert_one(user_dict)
        return {
            "message": "User registered successfully",
            "user_id": str(new_user.inserted_id)
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}"
        )

@router.post("/login")
async def login(credentials: dict):
    email = credentials.get("email")
    password = credentials.get("password")

    if not email or not password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email and password are required"
        )

    # 1. Find the user by email
    user = await db["users"].find_one({"email": email})
    
    # 2. Check if user exists and password is correct
    if not user or not verify_password(password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # 3. Create the JWT Token
    access_token = create_access_token(
        data={"sub": user["email"], "id": str(user["_id"])}
    )

    # 4. Return the token and user info
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "username": user["username"],
            "email": user["email"]
        }
    }
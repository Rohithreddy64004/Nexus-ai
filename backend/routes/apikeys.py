from fastapi import APIRouter, Depends, HTTPException
import secrets
from datetime import datetime
from core.database import db
from routes.auth import get_current_user

router = APIRouter()

@router.post("/generate")
async def generate_new_key(data: dict, current_user: dict = Depends(get_current_user)):
    label = data.get("label", "My Application")
    
    # Generate a unique key
    # Format: nx_live_ (so users know it's a NexusAI key)
    raw_key = f"nx_live_{secrets.token_urlsafe(32)}"
    
    key_doc = {
        "user_id": str(current_user["_id"]),
        "label": label,
        "key": raw_key, # In production, you'd hash this. For MVP, we store it.
        "created_at": datetime.utcnow(),
        "last_used": None,
        "usage_count": 0,
        "is_active": True
    }
    
    await db["apikeys"].insert_one(key_doc)
    
    # Return the full key ONLY ONCE
    return {"api_key": raw_key, "label": label}

@router.get("/")
async def list_my_keys(current_user: dict = Depends(get_current_user)):
    cursor = db["apikeys"].find({"user_id": str(current_user["_id"])})
    keys = await cursor.to_list(length=20)
    
    for k in keys:
        k["id"] = str(k["_id"])
        # MASK THE KEY for safety in the dashboard list
        k["display_key"] = f"{k['key'][:12]}****************"
        del k["_id"]
        del k["key"] # Never send the full key in a list
        
    return keys
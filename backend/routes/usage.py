from fastapi import APIRouter, Depends
from core.database import db
from routes.auth import get_current_user

router = APIRouter()

@router.get("/stats") # This makes the full URL: /api/usage/stats
async def get_user_stats(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    total_calls = await db["usage_logs"].count_documents({"user_id": user_id})
    total_keys = await db["apikeys"].count_documents({"user_id": user_id})
    
    return {
        "total_requests": total_calls,
        "active_keys": total_keys,
        "tokens_consumed": f"{total_calls * 150:,}",
        "status": "Online"
    }
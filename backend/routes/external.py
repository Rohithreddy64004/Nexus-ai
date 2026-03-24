from fastapi import APIRouter, Header, HTTPException, Request
from core.database import db
import httpx
import os
from datetime import datetime

router = APIRouter()

HF_TOKEN = os.getenv("HF_TOKEN")
MODEL_URL = "https://api-inference.huggingface.co/models/saireddy64/nexusai-llama"

async def validate_api_key(auth_header: str):
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid Authorization Header")
    
    key_token = auth_header.split(" ")[1]
    
    # Check MongoDB Atlas for this key
    key_record = await db["apikeys"].find_one({"key": key_token, "is_active": True})
    
    if not key_record:
        raise HTTPException(status_code=401, detail="Invalid or Revoked API Key")
    
    return key_record

@router.post("/chat")
async def external_api_chat(request: Request, authorization: str = Header(None)):
    # 1. Validate the API Key
    key_record = await validate_api_key(authorization)
    
    # 2. Get data from the external app
    body = await request.json()
    prompt = body.get("prompt")

    # 3. Increment Usage in Atlas
    await db["apikeys"].update_one(
        {"_id": key_record["_id"]},
        {
            "$inc": {"usage_count": 1},
            "$set": {"last_used": datetime.utcnow()}
        }
    )

    # 4. Forward to your Llama Model on Hugging Face
    headers = {"Authorization": f"Bearer {HF_TOKEN}"}
    payload = {"inputs": prompt, "parameters": {"max_new_tokens": 500}}

    async with httpx.AsyncClient() as client:
        response = await client.post(MODEL_URL, headers=headers, json=payload)
        return response.json()
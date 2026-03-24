from fastapi import APIRouter, Depends, HTTPException
import httpx
import os
from datetime import datetime # <--- IF THIS WAS MISSING, IT CAUSES 500
from core.database import db
from routes.auth import get_current_user

router = APIRouter()

# Use the NEW Hugging Face Router URL
MODEL_URL = "https://huggingface.co/saireddy64/nexusai-llama"
HF_TOKEN = os.getenv("HF_TOKEN")

@router.post("/query")
async def chat_query(data: dict, current_user: dict = Depends(get_current_user)):
    prompt = data.get("prompt")
    if not prompt:
        raise HTTPException(status_code=400, detail="Prompt is empty")

    # 1. Log usage (This prevents the 500 if collection doesn't exist yet)
    try:
        await db["usage_logs"].insert_one({
            "user_id": str(current_user["_id"]),
            "timestamp": datetime.utcnow(),
            "prompt": prompt[:50]
        })
    except Exception as e:
        print(f"Log Error: {e}")

    # 2. Call Hugging Face
    headers = {"Authorization": f"Bearer {HF_TOKEN}"}
    payload = {"inputs": prompt, "parameters": {"max_new_tokens": 500, "temperature": 0.7}}

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(MODEL_URL, headers=headers, json=payload, timeout=60.0)
            
            if response.status_code != 200:
                # Handle HF errors (like 503 loading)
                return {"error": f"Hugging Face returned {response.status_code}: {response.text}"}
            
            result = response.json()
            
            # Extract string safely
            if isinstance(result, list) and len(result) > 0:
                return {"answer": result[0].get("generated_text", "No text generated")}
            
            return {"answer": str(result)}

        except Exception as e:
            # This handles connection timeouts
            raise HTTPException(status_code=500, detail=f"Inference Error: {str(e)}")
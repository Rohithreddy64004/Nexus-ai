from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.database import check_db_connection
from routes import auth,apikeys, chat, external,usage

app = FastAPI(title="NexusAI Backend")

# Configure CORS so your React frontend can talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # Your React URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await check_db_connection()

# Include authentication routes
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(apikeys.router, prefix="/api/keys", tags=["Keys"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(usage.router, prefix="/api/usage", tags=["Usage"])
app.include_router(external.router, prefix="/v1") 

@app.get("/")
async def root():
    return {"message": "NexusAI Backend is running"}
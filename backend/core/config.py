import os
from pathlib import Path
from dotenv import load_dotenv

# This finds the exact folder where this config.py is, then goes up to the backend folder
BASE_DIR = Path(__file__).resolve().parent.parent
env_path = BASE_DIR / ".env"

# Force load the .env file
load_dotenv(dotenv_path=env_path)

class Settings:
    PROJECT_NAME: str = "NexusAI"
    # Try grabbing MONGODB_URL first, if not found, try MONGO_URI
    MONGODB_URL: str = os.getenv("MONGODB_URL") or os.getenv("MONGO_URI")
    DATABASE_NAME: str = "nexusai"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "default_secret_key_123")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

settings = Settings()

# --- THE DEBUGGER ---
print(f"--- DEBUG INFO ---")
print(f"Looking for .env at: {env_path}")
if os.path.exists(env_path):
    print("✅ .env file EXISTS in that folder.")
else:
    print("❌ .env file NOT FOUND in that folder.")

if settings.MONGODB_URL:
    print(f"✅ URL found in .env (Starts with: {settings.MONGODB_URL[:15]}...)")
else:
    print("❌ URL IS STILL MISSING FROM SETTINGS!")
print(f"------------------")
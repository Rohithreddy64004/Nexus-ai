from motor.motor_asyncio import AsyncIOMotorClient
from .config import settings
import certifi

# Connect to Atlas
client = AsyncIOMotorClient(settings.MONGODB_URL, tlsCAFile=certifi.where())
db = client[settings.DATABASE_NAME]

async def check_db_connection():
    try:
        # Send a ping to confirm a successful connection
        await client.admin.command('ping')
        print("✅ Connected to MongoDB Atlas (Cluster0)!")
    except Exception as e:
        print(f"❌ MongoDB Connection Error: {e}")
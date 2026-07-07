import logging
from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings
from typing import List, Dict, Any

logger = logging.getLogger("app")

# Global in-memory fallback database
in_memory_scans: List[Dict[str, Any]] = []

class DatabaseManager:
    client: AsyncIOMotorClient = None
    db = None

    @classmethod
    async def connect_db(cls):
        logger.info(f"Connecting to MongoDB database context: {settings.MONGO_URI}")
        # Set low serverSelectionTimeoutMS to prevent API lag if MongoDB is offline
        cls.client = AsyncIOMotorClient(settings.MONGO_URI, serverSelectionTimeoutMS=2000)
        cls.db = cls.client.get_default_database()
        logger.info("MongoDB database connection established.")

    @classmethod
    async def close_db(cls):
        if cls.client is not None:
            logger.info("Closing MongoDB database client pool...")
            cls.client.close()
            logger.info("MongoDB client pool closed.")

db_manager = DatabaseManager()

async def save_scan_record(record: Dict[str, Any]) -> None:
    """
    Saves a scanned report into MongoDB, with a fallback to in-memory arrays.
    """
    if db_manager.db is not None:
        try:
            # Attempt insertion with quick timeout check
            await db_manager.db.scans.insert_one(record.copy())
            logger.info(f"Successfully saved scan {record['scan_id']} to MongoDB.")
            return
        except Exception as e:
            logger.error(f"MongoDB write failed: {e}. Falling back to in-memory storage.")
            
    in_memory_scans.append(record)
    logger.info(f"Successfully saved scan {record['scan_id']} to in-memory fallback list.")

async def get_all_scans() -> List[Dict[str, Any]]:
    """
    Fetches all scanned reports from MongoDB or in-memory lists, sorted newest first.
    """
    if db_manager.db is not None:
        try:
            cursor = db_manager.db.scans.find().sort("timestamp", -1)
            scans = await cursor.to_list(length=1000)
            # Remove MongoDB ObjectIds to prevent serializing errors
            for s in scans:
                if "_id" in s:
                    s["_id"] = str(s["_id"])
            return scans
        except Exception as e:
            logger.error(f"MongoDB read failed: {e}. Retrieving from in-memory fallback list.")
            
    # Return reversed in-memory list to match newest first sorting
    return list(reversed(in_memory_scans))

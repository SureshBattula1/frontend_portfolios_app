from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import os
from pathlib import Path

# Import API routes
from api.auth import router as auth_router
from api.portfolios import router as portfolios_router
from api.templates import router as templates_router
from api.payments import router as payments_router

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'portfolio_platform')]

# Create the main app
app = FastAPI(
    title="Portfolio Platform API",
    description="Dynamic Portfolio Platform Backend",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],  # Configure this properly for production
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(portfolios_router)
app.include_router(templates_router)
app.include_router(payments_router)

# Root endpoint
@app.get("/api/")
async def root():
    return {"message": "Portfolio Platform API", "version": "1.0.0"}

# Health check
@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "portfolio-platform-api"}

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
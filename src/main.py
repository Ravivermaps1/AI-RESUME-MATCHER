
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.api.routes import router
from src.core.config import settings
from src.core.logger import get_logger

logger = get_logger(__name__)

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI Powered Resume Matching and Analysis System"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://ai-resume-matcher-frontend-v2.onrender.com",
 ],
    
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(router)


@app.get("/")
async def root():
    return {
        "message": "Welcome to AI Resume Matcher",
        "version": settings.APP_VERSION,
        "status": "running",
        "docs": "/docs"
    }


@app.on_event("startup")
async def startup_event():
    logger.info("AI Resume Matcher API started successfully.")


@app.on_event("shutdown")
async def shutdown_event():
    logger.info("AI Resume Matcher API shutting down.")

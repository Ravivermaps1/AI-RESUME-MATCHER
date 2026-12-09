import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class Settings:
    APP_NAME: str = "AI Resume Matcher"
    APP_VERSION: str = "1.0.0"

    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")

    MAX_FILE_SIZE: int = 5 * 1024 * 1024

    ALLOWED_EXTENSIONS: list = [".pdf"]

settings = Settings()

import re
from pathlib import Path
from typing import Any

from src.core.logger import get_logger

logger = get_logger(__name__)

MAX_FILE_SIZE = 5 * 1024 * 1024

ALLOWED_EXTENSIONS = {".pdf"}


def clean_text(text: str) -> str:
    """Clean and normalize text."""

    if not isinstance(text, str):
        raise TypeError("Input must be a string.")

    text = text.strip()
    text = re.sub(r"\s+", " ", text)

    return text


def validate_pdf(file_path: str) -> bool:
    """Validate PDF file extension and size."""

    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError("File does not exist.")

    if path.suffix.lower() not in ALLOWED_EXTENSIONS:
        raise ValueError("Only PDF files are allowed.")

    if path.stat().st_size > MAX_FILE_SIZE:
        raise ValueError("File size exceeds 5 MB.")

    logger.info("PDF validation successful: %s", path.name)

    return True


def format_percentage(value: float) -> str:
    """Format numeric score as percentage."""

    if not isinstance(value, (int, float)):
        raise TypeError("Percentage must be numeric.")

    if not 0 <= value <= 100:
        raise ValueError("Percentage must be between 0 and 100.")

    return f"{value:.2f}%"


def get_file_extension(filename: str) -> str:
    """Return lowercase file extension."""

    return Path(filename).suffix.lower()


def truncate_text(text: str, limit: int = 1000) -> str:
    """Limit text length."""

    if limit < 0:
        raise ValueError("Limit cannot be negative.")

    return text[:limit]

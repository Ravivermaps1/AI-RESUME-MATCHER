
import re
from typing import Dict, List

from src.core.logger import get_logger

logger = get_logger(__name__)


def clean_text(text: str) -> str:
    """Clean unnecessary spaces and characters."""

    if not isinstance(text, str):
        raise TypeError("Job description must be a string.")

    text = text.strip()
    text = re.sub(r"\s+", " ", text)

    return text


def parse_job_description(job_description: str) -> Dict:
    """
    Parse job description and extract basic information.
    """

    if not job_description or not job_description.strip():
        raise ValueError("Job description cannot be empty.")

    cleaned_text = clean_text(job_description)

    # Extract email addresses
    emails = re.findall(
        r"[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}",
        cleaned_text
    )

    # Extract URLs
    urls = re.findall(
        r"https?://\S+",
        cleaned_text
    )

    # Split into sentences
    sentences = re.split(
        r"(?<=[.!?])\s+",
        cleaned_text
    )

    result = {
        "original_text": job_description,
        "cleaned_text": cleaned_text,
        "word_count": len(cleaned_text.split()),
        "emails": list(set(emails)),
        "urls": list(set(urls)),
        "sentences": sentences
    }

    logger.info(
        "Job description parsed successfully. Words: %s",
        result["word_count"]
    )

    return result

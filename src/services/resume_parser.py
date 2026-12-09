
from pathlib import Path
from pypdf import PdfReader

from src.core.logger import get_logger

logger = get_logger(__name__)

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB


def extract_resume_text(file_path: str) -> str:
    """
    Extract text from a PDF resume.

    Args:
        file_path: Path of the PDF resume.

    Returns:
        Extracted resume text.
    """

    path = Path(file_path)

    # Check file existence
    if not path.exists():
        raise FileNotFoundError(f"Resume not found: {file_path}")

    # Check PDF extension
    if path.suffix.lower() != ".pdf":
        raise ValueError("Only PDF files are supported.")

    # Check file size
    if path.stat().st_size > MAX_FILE_SIZE:
        raise ValueError("Resume file must be smaller than 5 MB.")

    try:
        reader = PdfReader(str(path))

        if reader.is_encrypted:
            raise ValueError("Encrypted PDF files are not supported.")

        extracted_text = []

        for page_number, page in enumerate(reader.pages, start=1):
            text = page.extract_text()

            if text:
                extracted_text.append(text)

        resume_text = "\n".join(extracted_text).strip()

        if not resume_text:
            raise ValueError(
                "No readable text found. The PDF may be scanned."
            )

        logger.info(
            "Resume parsed successfully: %s",
            path.name
        )

        return resume_text

    except Exception:
        logger.exception("Failed to parse resume: %s", path.name)
        raise

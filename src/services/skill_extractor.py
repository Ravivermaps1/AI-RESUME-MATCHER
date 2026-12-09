
import re
from typing import List

from src.core.logger import get_logger

logger = get_logger(__name__)


TECHNICAL_SKILLS = [
    "Python",
    "Java",
    "JavaScript",
    "TypeScript",
    "C++",
    "C#",
    "SQL",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "FastAPI",
    "Flask",
    "Django",
    "React",
    "Node.js",
    "HTML",
    "CSS",
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Science",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "TensorFlow",
    "PyTorch",
    "NLP",
    "Git",
    "GitHub",
    "Docker",
    "AWS",
    "Azure",
    "Power BI",
    "Tableau",
    "Excel",
    "REST API",
    "Linux"
]


def extract_skills(text: str) -> List[str]:
    """Extract technical skills from text."""

    if not isinstance(text, str):
        raise TypeError("Input must be a string.")

    if not text.strip():
        return []

    found_skills = []

    for skill in TECHNICAL_SKILLS:
        pattern = (
            r"(?<!\w)"
            + re.escape(skill)
            + r"(?!\w)"
        )

        if re.search(pattern, text, re.IGNORECASE):
            found_skills.append(skill)

    logger.info(
        "Extracted %d technical skills.",
        len(found_skills)
    )

    return found_skills


from typing import Dict, List

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from src.core.logger import get_logger
from src.services.skill_extractor import extract_skills

logger = get_logger(__name__)


def calculate_similarity(resume_text: str, job_text: str) -> float:
    """Calculate text similarity using TF-IDF."""

    if not resume_text.strip() or not job_text.strip():
        return 0.0

    vectorizer = TfidfVectorizer(
        stop_words="english",
        ngram_range=(1, 2)
    )

    try:
        vectors = vectorizer.fit_transform(
            [resume_text, job_text]
        )

        similarity = cosine_similarity(
            vectors[0:1],
            vectors[1:2]
        )[0][0]

        return round(float(similarity * 100), 2)

    except ValueError:
        return 0.0


def match_resume(resume_text: str, job_text: str) -> Dict:
    """Compare resume with job description."""

    if not isinstance(resume_text, str):
        raise TypeError("Resume text must be a string.")

    if not isinstance(job_text, str):
        raise TypeError("Job description must be a string.")

    if not resume_text.strip():
        raise ValueError("Resume text cannot be empty.")

    if not job_text.strip():
        raise ValueError("Job description cannot be empty.")

    resume_skills = set(extract_skills(resume_text))
    job_skills = set(extract_skills(job_text))

    matched_skills = sorted(resume_skills & job_skills)
    missing_skills = sorted(job_skills - resume_skills)

    skill_score = (
        len(matched_skills) / len(job_skills) * 100
        if job_skills else 0.0
    )

    text_score = calculate_similarity(
        resume_text,
        job_text
    )

    # Combined matching score
    final_score = (
        (skill_score * 0.60) +
        (text_score * 0.40)
    )

    result = {
        "match_percentage": round(final_score, 2),
        "skill_match_percentage": round(skill_score, 2),
        "text_similarity_percentage": text_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "resume_skills": sorted(resume_skills),
        "required_skills": sorted(job_skills)
    }

    logger.info(
        "Resume matching completed. Score: %.2f%%",
        final_score
    )

    return result

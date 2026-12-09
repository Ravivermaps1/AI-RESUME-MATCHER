
from openai import OpenAI

from src.core.config import settings
from src.core.logger import get_logger

logger = get_logger(__name__)


def get_openai_client():
    """Initialize OpenAI API client."""

    if not settings.OPENAI_API_KEY:
        raise ValueError(
            "OPENAI_API_KEY is missing. Check your .env file."
        )

    return OpenAI(api_key=settings.OPENAI_API_KEY)


def analyze_resume(resume_text: str, job_description: str) -> str:
    """Analyze resume using OpenAI GPT."""

    if not resume_text.strip():
        raise ValueError("Resume text cannot be empty.")

    if not job_description.strip():
        raise ValueError("Job description cannot be empty.")

    try:
        client = get_openai_client()

        prompt = f"""
You are an expert technical resume analyst.

Analyze the following resume against the job description.

RESUME:
{resume_text[:12000]}

JOB DESCRIPTION:
{job_description[:6000]}

Provide analysis in these sections:

1. Candidate Summary
2. Relevant Experience
3. Technical Skills Match
4. Missing Skills
5. Resume Strengths
6. Improvement Suggestions
7. Overall Assessment

Be objective. Do not invent candidate experience,
qualifications, or skills.
Do not make a hiring decision based only on this analysis.
"""

        response = client.responses.create(
            model="gpt-6.2-astra",
            instructions=(
                "You are a professional resume analysis assistant. "
                "Be accurate, fair, and evidence-based."
            ),
            input=prompt,
            max_output_tokens=1500
        )

        result = response.output_text

        logger.info("OpenAI resume analysis completed.")

        return result or "No analysis generated."

    except Exception:
        logger.exception("OpenAI resume analysis failed.")
        raise


import pytest

from src.services.resume_matcher import match_resume


def test_resume_matching():
    resume = "Python developer with FastAPI and SQL experience."

    job = "Looking for Python developer with FastAPI, SQL and AWS."

    result = match_resume(resume, job)

    assert 0 <= result["match_percentage"] <= 100
    assert "Python" in result["matched_skills"]
    assert "AWS" in result["missing_skills"]


def test_empty_resume():
    with pytest.raises(ValueError):
        match_resume("", "Python developer required.")


def test_empty_job_description():
    with pytest.raises(ValueError):
        match_resume("Python developer", "")

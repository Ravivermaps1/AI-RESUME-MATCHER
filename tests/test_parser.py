
import pytest

from src.services.job_parser import parse_job_description
from src.services.skill_extractor import extract_skills


def test_job_parser():
    result = parse_job_description(
        "Python Developer required. Must know FastAPI and SQL."
    )

    assert result["word_count"] == 8
    assert "Python Developer required." in result["sentences"]


def test_skill_extractor():
    skills = extract_skills(
        "I know Python, FastAPI, SQL and Docker."
    )

    assert "Python" in skills
    assert "FastAPI" in skills
    assert "SQL" in skills
    assert "Docker" in skills


def test_empty_job_description():
    with pytest.raises(ValueError):
        parse_job_description("")


def test_empty_skill_text():
    assert extract_skills("") == []

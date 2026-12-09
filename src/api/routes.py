
import tempfile
from pathlib import Path

from fastapi import APIRouter, File, Form, HTTPException, UploadFile

from src.services.resume_parser import extract_resume_text
from src.services.resume_matcher import match_resume
from src.core.logger import get_logger

router = APIRouter(prefix="/api/v1", tags=["Resume Matcher"])

logger = get_logger(__name__)

MAX_FILE_SIZE = 5 * 1024 * 1024


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "AI Resume Matcher API is running"
    }


@router.post("/match")
async def match_resume_api(
    job_description: str = Form(...),
    resume: UploadFile = File(...)
):
    temp_path = None

    try:
        if not job_description.strip():
            raise HTTPException(
                status_code=400,
                detail="Job description cannot be empty."
            )

        if not resume.filename or Path(resume.filename).suffix.lower() != ".pdf":
            raise HTTPException(
                status_code=400,
                detail="Only PDF resumes are allowed."
            )

        # Read uploaded file with size limit
        content = await resume.read(MAX_FILE_SIZE + 1)

        if len(content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail="Resume file must be smaller than 5 MB."
            )

        if not content.startswith(b"%PDF-"):
            raise HTTPException(
                status_code=400,
                detail="Invalid PDF file."
            )

        with tempfile.NamedTemporaryFile(
            suffix=".pdf",
            delete=False
        ) as temp_file:
            temp_file.write(content)
            temp_path = temp_file.name

        resume_text = extract_resume_text(temp_path)

        result = match_resume(
            resume_text,
            job_description
        )

        return {
            "status": "success",
            "filename": Path(resume.filename).name,
            "result": result
        }

    except HTTPException:
        raise

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:
        logger.exception("Resume matching API failed.")

        raise HTTPException(
            status_code=500,
            detail="Something went wrong while processing resume."
        )

    finally:
        if temp_path:
            Path(temp_path).unlink(missing_ok=True)

@router.post("/analyze")
async def analyze_resume_api(
    job_description: str = Form(...),
    resume: UploadFile = File(...)
):
    temp_path = None

    try:
        if not job_description.strip():
            raise HTTPException(
                status_code=400,
                detail="Job description cannot be empty."
            )

        if not resume.filename or Path(resume.filename).suffix.lower() != ".pdf":
            raise HTTPException(
                status_code=400,
                detail="Only PDF resumes are allowed."
            )

        content = await resume.read(MAX_FILE_SIZE + 1)

        if len(content) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail="Resume file must be smaller than 5 MB."
            )

        if not content.startswith(b"%PDF-"):
            raise HTTPException(
                status_code=400,
                detail="Invalid PDF file."
            )

        with tempfile.NamedTemporaryFile(
            suffix=".pdf",
            delete=False
        ) as temp_file:
            temp_file.write(content)
            temp_path = temp_file.name

        resume_text = extract_resume_text(temp_path)

        result = match_resume(
            resume_text,
            job_description
        )

        matched = result["matched_skills"]
        missing = result["missing_skills"]

        suggestions = []

        if missing:
            suggestions.append(
                "Consider learning or highlighting these required skills: "
                + ", ".join(missing)
            )

        if not matched:
            suggestions.append(
                "Add relevant skills and project experience matching the job description."
            )

        if result["match_percentage"] < 50:
            suggestions.append(
                "Improve your resume by adding relevant projects and experience."
            )
        else:
            suggestions.append(
                "Highlight your strongest matching skills near the top of your resume."
            )

        analysis = {
            "candidate_summary": (
                f"Your resume has a {result['match_percentage']}% match "
                "with the provided job description."
            ),
            "matched_skills": matched,
            "missing_skills": missing,
            "strengths": [
                f"Your resume matches {len(matched)} required skills."
            ],
            "improvement_suggestions": suggestions,
            "overall_assessment": (
                "Resume analysis completed using free rule-based matching."
            ),
            "match_percentage": result["match_percentage"]
        }

        return {
            "status": "success",
            "analysis": analysis
        }

    except HTTPException:
        raise

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception:
        logger.exception("Resume analysis API failed.")
        raise HTTPException(
            status_code=500,
            detail="Resume analysis failed. Please try again."
        )

    finally:
        if temp_path:
            Path(temp_path).unlink(missing_ok=True)

 
# 🚀 AI Resume Matcher

<p align="center">
  <b>Smart Resume Analysis & Job Matching Platform</b>
</p>

<p align="center">
  🌐 **Live Website:** https://ai-resume-matcher-frontend-v2.onrender.com/
</p>

<p align="center">
  📌 Built with Python, FastAPI, React, and Machine Learning
</p>

---

## 📖 About The Project

AI Resume Matcher is a web-based resume analysis application that helps job seekers understand how well their resumes match a specific job description.

Users can upload their PDF resumes, paste a job description, and receive a matching score, matched skills, missing skills, and suggestions for improving their resumes.

The project uses rule-based skill extraction and TF-IDF cosine similarity to calculate resume matching scores.

## ✨ Features

- 📄 PDF Resume Upload (Maximum 5 MB)
- 🎯 Resume and Job Description Matching
- 📊 Overall Resume Match Percentage
- ✅ Matched Skills Identification
- ❌ Missing Skills Identification
- 💡 Resume Improvement Suggestions
- 📥 Downloadable PDF Analysis Report
- 📱 Responsive User Interface
- 🆓 Free Rule-Based Resume Analysis

## 🛠️ Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React
- jsPDF

**Backend**
- Python
- FastAPI
- Uvicorn
- PyPDF

**Machine Learning**
- Scikit-learn
- TF-IDF Vectorization
- Cosine Similarity

**Deployment & Tools**
- Git and GitHub
- Render

## ⚙️ How It Works

1. Upload your resume in PDF format.
2. Paste the target job description.
3. Click on Analyze Resume.
4. View your overall match percentage.
5. Check matched and missing skills.
6. Review improvement suggestions.
7. Download your analysis report as PDF.

## 📸 Application Preview

Visit the live application:

👉 https://ai-resume-matcher-frontend-v2.onrender.com/

## 💻 Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/Ravivermaps1/AI-RESUME-MATCHER.git
```

### 2. Open Project Directory

```bash
cd AI-RESUME-MATCHER
```

### 3. Create Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate Virtual Environment (Windows)

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install Backend Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run Backend

```bash
python run.py
```

Backend URL:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs

### 7. Run Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

## 📁 Project Structure

```text
AI-RESUME-MATCHER/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── src/
│   ├── ai/
│   ├── api/
│   ├── core/
│   ├── services/
│   └── utils/
│
├── tests/
├── requirements.txt
├── run.py
├── README.md
└── .gitignore
```

## 🔍 Matching Methodology

The application uses:

- Skill Extraction to identify relevant skills from resumes and job descriptions.
- TF-IDF Vectorization to represent text numerically.
- Cosine Similarity to compare resume content with job requirements.
- Skill Matching to identify matched and missing skills.

**Note:** The current implementation uses free rule-based analysis and machine learning techniques. It does not require a paid AI API key.

## 👨‍💻 Founder & Developer

**Ravi Verma**

Founder & CEO | Creator of AI Resume Matcher

Passionate about technology, Python development, machine learning, and building useful solutions.

## 🌐 Project Links

- **Live Website:** https://ai-resume-matcher-frontend-v2.onrender.com/
- **GitHub Repository:** https://github.com/Ravivermaps1/AI-RESUME-MATCHER
- **Backend API:** https://ai-resume-matcher-backend-t45y.onrender.com
- **API Documentation:** https://ai-resume-matcher-backend-t45y.onrender.com/docs

## 📄 License

This project is open-source and available for learning and educational purposes.

---

<p align="center">
  ⭐ If you find this project useful, please consider giving it a star on GitHub!
</p>

<p align="center">
  **Made with ❤️ by Ravi Verma**
</p>

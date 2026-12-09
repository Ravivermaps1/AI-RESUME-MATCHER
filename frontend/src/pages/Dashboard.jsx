
import { useState } from "react";
import jsPDF from "jspdf";
import {
  Sparkles,
  CheckCircle,
  Download,
  FileSearch,
  UploadCloud,
  ClipboardList,
  Target,
  Lightbulb,
  Star,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";

import ResumeUpload from "../components/ResumeUpload";
import MatchResult from "../components/MatchResult";
import { matchResume, analyzeResume } from "../services/api";

function Dashboard() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [aiFeedback, setAiFeedback] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleAnalysis = async (file, jobDescription) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await matchResume(file, jobDescription);
      setResult(response.result);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to connect to backend. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAIAnalysis = async (file, jobDescription) => {
    setAiLoading(true);
    setAiFeedback(null);
    setError("");

    try {
      const response = await analyzeResume(file, jobDescription);
      setAiFeedback(response.analysis);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Resume feedback could not be generated."
      );
    } finally {
      setAiLoading(false);
    }
  };

  const downloadReport = () => {
    if (!aiFeedback) return;

    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(18);
    doc.text("Resume Analysis Report", 14, y);
    y += 15;

    const addSection = (heading, content) => {
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text(heading, 14, y);
      y += 8;

      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");

      const lines = doc.splitTextToSize(String(content || "None"), 180);

      lines.forEach((line) => {
        if (y > 280) {
          doc.addPage();
          y = 20;
        }
        doc.text(line, 14, y);
        y += 6;
      });

      y += 5;
    };

    addSection("Candidate Summary", aiFeedback.candidate_summary);
    addSection("Match Percentage", `${aiFeedback.match_percentage}%`);
    addSection("Matched Skills", aiFeedback.matched_skills.join(", "));
    addSection("Missing Skills", aiFeedback.missing_skills.join(", "));
    addSection(
      "Improvement Suggestions",
      aiFeedback.improvement_suggestions.join("\n")
    );
    addSection("Overall Assessment", aiFeedback.overall_assessment);

    doc.save("Resume-Analysis-Report.pdf");
  };

  const faqs = [
    {
      question: "What is AI Resume Matcher?",
      answer:
        "AI Resume Matcher is a resume analysis project that compares your uploaded PDF resume with a job description and shows matching skills, missing skills and a match score.",
    },
    {
      question: "Which file format is supported?",
      answer:
        "Currently, the application supports PDF resumes up to 5 MB.",
    },
    {
      question: "How is the match percentage calculated?",
      answer:
        "The application uses skill matching and text similarity to calculate a match score between your resume and the job description.",
    },
    {
      question: "Can I download my resume analysis?",
      answer:
        "Yes. After generating Resume Feedback, click the Download PDF button to save your analysis report.",
    },
    {
      question: "Does this application store my feedback?",
      answer:
        "The current rating interface is a frontend demonstration. Ratings and feedback are not saved to a database yet.",
    },
  ];

  const submitRating = () => {
    if (rating === 0) return;
    setFeedbackSubmitted(true);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-800">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="w-full px-5 lg:px-10 py-4 flex items-center justify-between">

          <a href="#home" className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl">
              <FileSearch className="text-white" size={25} />
            </div>
            <div>
              <h2 className="font-bold text-lg text-slate-900">
                Resume Matcher
              </h2>
              <p className="text-xs text-slate-500">
                Smart Resume Analysis
              </p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#matcher" className="hover:text-blue-600">Resume Matcher</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#how-it-works" className="hover:text-blue-600">How It Works</a>
            <a href="#faq" className="hover:text-blue-600">FAQ</a>
            <a href="#rate-us" className="hover:text-blue-600">Rate Us</a>
          </div>

          <a
            href="#matcher"
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition"
          >
            Get Started <ArrowRight size={16} />
          </a>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="lg:hidden border-t border-slate-200 bg-white p-5 flex flex-col gap-4 text-sm font-medium">
            {[
              ["Home", "#home"],
              ["Resume Matcher", "#matcher"],
              ["About", "#about"],
              ["How It Works", "#how-it-works"],
              ["FAQ", "#faq"],
              ["Rate Us", "#rate-us"],
            ].map(([label, link]) => (
              <a
                key={label}
                href={link}
                onClick={() => setMobileMenu(false)}
                className="hover:text-blue-600"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="bg-white px-5 lg:px-10 py-16 lg:py-24">
        <div className="w-full grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              <Sparkles size={16} /> Smart Resume Analysis
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mt-6">
              Build a
              <span className="text-blue-600"> Stronger </span>
              Resume. Find Your Next Opportunity.
            </h1>

            <p className="text-slate-600 text-lg leading-8 mt-6 max-w-2xl">
              Compare your resume with a job description, discover matching
              skills, identify missing skills and get suggestions to improve
              your resume.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#matcher"
                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-xl font-semibold flex items-center gap-2 transition"
              >
                Analyze My Resume <ArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="border border-slate-300 hover:border-blue-500 text-slate-700 px-7 py-3.5 rounded-xl font-semibold transition"
              >
                Learn More
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-9 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <ShieldCheck className="text-green-600" size={18} />
                PDF Support
              </span>
              <span className="flex items-center gap-2">
                <Zap className="text-blue-600" size={18} />
                Quick Analysis
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="text-green-600" size={18} />
                Free to Use
              </span>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 lg:p-12">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">
                  Resume Match Preview
                </h3>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                  Example
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-28 h-28 rounded-full border-8 border-blue-100 border-t-blue-600 flex items-center justify-center">
                  <span className="text-3xl font-bold text-blue-700">85%</span>
                </div>
                <div>
                  <p className="font-bold text-lg text-slate-900">
                    Resume Match Score
                  </p>
                  <p className="text-sm text-slate-500 mt-2">
                    Example score for demonstration only.
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {["Python", "SQL", "Machine Learning"].map((skill) => (
                  <div key={skill} className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{skill}</span>
                    <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                      <CheckCircle size={15} /> Matched
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="px-5 lg:px-10 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">
            What Can This Tool Do?
          </h2>
          <p className="text-slate-500 mt-3">
            Useful features to understand and improve your resume.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {[
            {
              icon: UploadCloud,
              title: "PDF Resume Upload",
              desc: "Upload your resume in PDF format for analysis.",
            },
            {
              icon: Target,
              title: "Resume Matching",
              desc: "Compare resume content with job requirements.",
            },
            {
              icon: Lightbulb,
              title: "Improvement Tips",
              desc: "Identify missing skills and improvement areas.",
            },
            {
              icon: Download,
              title: "PDF Report",
              desc: "Download your resume analysis report.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition"
              >
                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl w-fit">
                  <Icon size={25} />
                </div>
                <h3 className="font-bold text-lg mt-5">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-6 mt-2">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Resume Matcher */}
      <section id="matcher" className="px-5 lg:px-10 py-16 bg-white">
        <div className="text-center mb-10">
          <span className="text-blue-600 text-sm font-bold uppercase tracking-wider">
            Resume Analysis Tool
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
            Match Your Resume
          </h2>
          <p className="text-slate-500 mt-3">
            Upload your PDF resume and enter the job description below.
          </p>
        </div>

        {error && (
          <p className="max-w-5xl mx-auto mb-5 bg-red-50 text-red-700 p-4 rounded-xl">
            {error}
          </p>
        )}

        <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-7 items-start">
          <ResumeUpload
            onSubmit={handleAnalysis}
            onAIAnalysis={handleAIAnalysis}
            loading={loading}
            aiLoading={aiLoading}
          />

          <div className="space-y-5">
            <MatchResult result={result} />

            {aiLoading && (
              <div className="bg-purple-50 text-purple-700 rounded-xl p-5">
                Analyzing your resume. Please wait...
              </div>
            )}

            {aiFeedback && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="text-purple-600" size={22} />
                    <h2 className="text-lg font-bold text-slate-900">
                      Resume Feedback
                    </h2>
                  </div>

                  <button
                    onClick={downloadReport}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                  >
                    <Download size={16} /> Download PDF
                  </button>
                </div>

                <div className="space-y-5 text-sm text-slate-700">
                  <p>
                    <strong>Candidate Summary:</strong>{" "}
                    {aiFeedback.candidate_summary}
                  </p>

                  <div>
                    <div className="flex justify-between mb-2">
                      <strong>Resume Match Score</strong>
                      <strong className="text-blue-600 text-xl">
                        {aiFeedback.match_percentage}%
                      </strong>
                    </div>
                    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{
                          width: `${aiFeedback.match_percentage}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <strong className="text-green-700">Matched Skills</strong>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {aiFeedback.matched_skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <strong className="text-red-700">Missing Skills</strong>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {aiFeedback.missing_skills.length > 0 ? (
                        aiFeedback.missing_skills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-green-600">
                          No missing skills!
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <strong className="text-blue-700">
                      Improvement Suggestions
                    </strong>
                    <div className="space-y-3 mt-3">
                      {aiFeedback.improvement_suggestions.map((item, index) => (
                        <div
                          key={index}
                          className="flex gap-3 items-start bg-blue-50 border border-blue-100 p-4 rounded-xl"
                        >
                          <Sparkles
                            size={18}
                            className="text-blue-600 shrink-0 mt-1"
                          />
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="text-purple-600" size={20} />
                      <strong className="text-purple-800">
                        Overall Assessment
                      </strong>
                    </div>
                    <p className="leading-6">
                      {aiFeedback.overall_assessment}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!result && !aiFeedback && !aiLoading && (
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8 text-center">
                <FileSearch className="mx-auto text-blue-500" size={40} />
                <h3 className="font-bold text-slate-900 mt-4">
                  Your Results Will Appear Here
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  Upload a resume and enter a job description to get started.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-5 lg:px-10 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">
              About The Project
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-3">
              Making Resume Analysis Easier
            </h2>
            <p className="text-slate-600 leading-8 mt-5">
              AI Resume Matcher is a resume analysis project designed to help
              users understand how well their resume matches a job description.
              It extracts resume text, compares relevant skills and calculates
              a matching score.
            </p>
            <p className="text-slate-600 leading-8 mt-4">
              The application also provides missing skill information,
              improvement suggestions and a downloadable PDF report to help
              users review their resume.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <FileSearch className="text-blue-600" size={30} />
              <h3 className="font-bold mt-4">Resume Parsing</h3>
              <p className="text-sm text-slate-500 mt-2 leading-6">
                Extracts readable information from uploaded PDF resumes.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <Target className="text-blue-600" size={30} />
              <h3 className="font-bold mt-4">Skill Comparison</h3>
              <p className="text-sm text-slate-500 mt-2 leading-6">
                Compares resume skills with the job requirements.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <Lightbulb className="text-blue-600" size={30} />
              <h3 className="font-bold mt-4">Useful Suggestions</h3>
              <p className="text-sm text-slate-500 mt-2 leading-6">
                Shows possible areas where the resume can be improved.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <Download className="text-blue-600" size={30} />
              <h3 className="font-bold mt-4">Export Report</h3>
              <p className="text-sm text-slate-500 mt-2 leading-6">
                Generates a PDF report of the resume analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white px-5 lg:px-10 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">
            How It Works
          </h2>
          <p className="text-slate-500 mt-3">
            Follow these simple steps to analyze your resume.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {[
            {
              number: "01",
              icon: UploadCloud,
              title: "Upload Resume",
              desc: "Upload your resume as a PDF file.",
            },
            {
              number: "02",
              icon: ClipboardList,
              title: "Enter Job Description",
              desc: "Paste the job description you want to match.",
            },
            {
              number: "03",
              icon: Target,
              title: "View Your Results",
              desc: "Review match score, skills and suggestions.",
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative border border-slate-200 rounded-2xl p-7 text-center"
              >
                <span className="text-5xl font-bold text-blue-100">
                  {step.number}
                </span>
                <div className="bg-blue-50 text-blue-600 rounded-xl p-4 w-fit mx-auto mt-3">
                  <Icon size={30} />
                </div>
                <h3 className="font-bold text-lg mt-5">{step.title}</h3>
                <p className="text-sm text-slate-500 mt-2 leading-6">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-5 lg:px-10 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 mt-3">
              Find answers to common questions.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="w-full flex justify-between items-center gap-4 p-5 text-left font-semibold text-slate-800 hover:text-blue-600"
                >
                  {faq.question}
                  <span className="text-xl">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <p className="px-5 pb-5 text-sm text-slate-600 leading-7">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rate Us */}
      <section id="rate-us" className="px-5 lg:px-10 py-16 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-blue-50 p-4 rounded-2xl w-fit mx-auto">
            <Star className="text-blue-600" size={32} />
          </div>

          <h2 className="text-3xl font-bold text-slate-900 mt-5">
            Rate Your Experience
          </h2>
          <p className="text-slate-500 mt-3">
            Tell us what you think about the Resume Matcher.
          </p>

          {!feedbackSubmitted ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-7 mt-8">
              <p className="font-semibold text-slate-800">
                How would you rate this website?
              </p>

              <div className="flex justify-center gap-3 mt-5">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} stars`}
                    className="transition hover:scale-110"
                  >
                    <Star
                      size={34}
                      fill={value <= rating ? "#F59E0B" : "none"}
                      className={
                        value <= rating
                          ? "text-amber-500"
                          : "text-slate-300"
                      }
                    />
                  </button>
                ))}
              </div>

              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Write your feedback here (optional)..."
                rows={4}
                className="w-full mt-6 p-4 rounded-xl border border-slate-300 outline-none focus:border-blue-500 resize-none"
              />

              <button
                onClick={submitRating}
                disabled={rating === 0}
                className="mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                Submit Rating
              </button>

              <p className="text-xs text-slate-400 mt-3">
                Demo only: feedback is not saved to a database yet.
              </p>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 mt-8">
              <CheckCircle className="text-green-600 mx-auto" size={38} />
              <h3 className="font-bold text-green-800 text-xl mt-3">
                Thank You For Your Feedback!
              </h3>
              <p className="text-green-700 mt-2">
                Your {rating}-star rating has been recorded in this session.
              </p>
            </div>
          )}
        </div>
      </section>

{/* Founder Section */}
<section className="px-5 lg:px-10 py-16 bg-blue-50">
  <div className="max-w-3xl mx-auto text-center">
    <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold mx-auto shadow-lg">
      RV
    </div>

    <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm mt-6">
      Founder & CEO
    </p>

    <h2 className="text-3xl font-bold text-slate-900 mt-2">
      Ravi Verma
    </h2>

    <p className="text-slate-600 mt-3">
      Creator of AI Resume Matcher
    </p>

    <p className="text-slate-500 text-sm mt-4 max-w-xl mx-auto leading-7">
      Passionate about technology and building smart solutions
      that make resume analysis and job matching easier.
    </p>
  </div>
</section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white px-5 lg:px-10 py-10">
        <div className="w-full flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="flex items-center gap-3">
              <FileSearch size={27} />
              <h2 className="font-bold text-xl">AI Resume Matcher</h2>
            </div>
            <p className="text-slate-400 text-sm mt-4 max-w-md leading-6">
              A resume analysis project that helps users compare their resumes
              with job descriptions and identify improvement areas.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm text-slate-400">
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#matcher" className="hover:text-white">Resume Matcher</a>
              <a href="#about" className="hover:text-white">About</a>
              <a href="#faq" className="hover:text-white">FAQ</a>
              <a href="#rate-us" className="hover:text-white">Rate Us</a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} AI Resume Matcher. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;


import { useState } from "react";
import {
  UploadCloud,
  FileText,
  X,
  BriefcaseBusiness,
  Sparkles
} from "lucide-react";

function ResumeUpload({
  onSubmit,
  onAIAnalysis,
  loading = false,
  aiLoading = false,
}) { 
     const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    setError("");

    if (!selectedFile) return;

    if (!selectedFile.name.toLowerCase().endsWith(".pdf")) {
      setError("Please upload a PDF file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!file) {
      setError("Please upload a resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter a job description.");
      return;
    }

    onSubmit?.(file, jobDescription);
  };

  const removeFile = () => {
    setFile(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6"
    >

      {/* Heading */}
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Resume Analysis
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Upload a resume and compare it with a job description.
        </p>
      </div>

      {/* PDF Upload */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          Upload Resume (PDF)
        </label>

        <label className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition bg-slate-50">

          <UploadCloud size={38} className="text-blue-600 mb-3" />

          <p className="font-semibold text-slate-700">
            Click to upload your resume
          </p>

          <p className="text-xs text-slate-400 mt-2">
            PDF only · Maximum 5 MB
          </p>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />

        </label>

        {file && (
          <div className="flex items-center justify-between mt-4 bg-blue-50 p-4 rounded-xl">

            <div className="flex items-center gap-3">
              <FileText className="text-blue-600" />

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {file.name}
                </p>

                <p className="text-xs text-slate-500">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={removeFile}
              className="text-red-500 hover:text-red-700"
              aria-label="Remove file"
            >
              <X size={20} />
            </button>

          </div>
        )}
      </div>

      {/* Job Description */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
          <BriefcaseBusiness size={18} />
          Job Description
        </label>

        <textarea
          rows={7}
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
          placeholder="Paste your job description here..."
          className="w-full border border-slate-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500 resize-y text-sm"
        />
      </div>

      {/* Error */}
      {error && (
        <p role="alert" className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition"
      >
        <Sparkles size={19} />

        {loading ? "Analyzing Resume..." : "Analyze Resume"}
      </button>
      <button
        type="button"
        onClick={() => {
            if (!file) {
            setError("Please upload a resume first.");
            return;
            }

            if (!jobDescription.trim()) {
            setError("Please enter a job description.");
            return;
            }

            setError("");
            onAIAnalysis?.(file, jobDescription);
        }}
        disabled={aiLoading}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition"
        >
        <Sparkles size={19} />
        {aiLoading ? "Generating AI Feedback..." : "Get AI Resume Feedback"}
        </button>
    </form>
  );
}

export default ResumeUpload;

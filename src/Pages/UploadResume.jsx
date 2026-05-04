import axios from "axios";
import { motion } from "framer-motion";
import { Download, FileUp, Loader2, Sparkles, Target } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { setuserData } from "../Store/Slice";

const ANALYZE_CREDIT_COST = 10;
const ANALYSIS_HISTORY_PREFIX = "resume_analysis_history";

const getHistoryKey = (user) => {
  const userIdentifier = user?._id || user?.email || "guest";
  return `${ANALYSIS_HISTORY_PREFIX}:${userIdentifier}`;
};

const saveAnalysisToHistory = (user, analysisData) => {
  const key = getHistoryKey(user);

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    fileName: analysisData?.fileName || "resume",
    atsScore: analysisData?.atsScore || 0,
    summary: analysisData?.summary || "",
    suggestions: Array.isArray(analysisData?.suggestions)
      ? analysisData.suggestions
      : [],
    improvedResume: analysisData?.improvedResume || "",
    formatProfile: analysisData?.formatProfile || null,
  };

  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    const safeArray = Array.isArray(parsed) ? parsed : [];
    const next = [entry, ...safeArray].slice(0, 25);
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    localStorage.setItem(key, JSON.stringify([entry]));
  }
};

const UploadResume = () => {
  const MotionDiv = motion.div;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user?.userdata);

  const [resumeFile, setResumeFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const serverUrl = import.meta.env.VITE_SERVER_URL;

  useEffect(() => {
    if (userData && (userData.credits || 0) < ANALYZE_CREDIT_COST) {
      navigate("/pricing");
    }
  }, [navigate, userData]);

  const scoreColor = useMemo(() => {
    const score = analysis?.atsScore || 0;
    if (score >= 80) return "text-emerald-600";
    if (score >= 60) return "text-amber-600";
    return "text-rose-600";
  }, [analysis?.atsScore]);

  const onFileChange = (event) => {
    setError("");
    setAnalysis(null);
    const file = event.target.files?.[0] || null;
    setResumeFile(file);
  };

  const handleAnalyze = async () => {
    if (!userData) {
      navigate("/auth");
      return;
    }

    if (!resumeFile) {
      setError("Please select your resume first.");
      return;
    }

    if ((userData?.credits || 0) < ANALYZE_CREDIT_COST) {
      navigate("/pricing");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resumeFile);

    try {
      setError("");
      setIsAnalyzing(true);

      const response = await axios.post(
        `${serverUrl}/api/user/analyze-resume`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const analysisData = response.data?.data || null;
      setAnalysis(analysisData);
      if (analysisData) {
        saveAnalysisToHistory(userData, analysisData);
      }
      if (typeof response.data?.remainingCredits === "number") {
        dispatch(
          setuserData({
            ...(userData || {}),
            credits: response.data.remainingCredits,
          })
        );
      }
    } catch (apiError) {
      const backendMessage = apiError.response?.data?.message;
      const backendError = apiError.response?.data?.error;
      const shouldRedirectToPricing =
        apiError.response?.status === 402 ||
        backendMessage?.toLowerCase().includes("insufficient credits");

      if (shouldRedirectToPricing) {
        navigate("/pricing");
      }

      setError(
        backendError
          ? `${backendMessage || "Failed to analyze resume"}: ${backendError}`
          : backendMessage || "Failed to analyze resume. Please try again."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownloadImprovedPdf = async () => {
    if (!analysis?.improvedResume) {
      setError("No improved ATS resume found. Analyze first.");
      return;
    }

    try {
      setError("");
      setIsDownloading(true);

      const response = await axios.post(
        `${serverUrl}/api/user/download-improved-resume`,
        {
          improvedResume: analysis.improvedResume,
          fileName: analysis.fileName || "resume",
          suggestions: analysis.suggestions || [],
          formatProfile: analysis.formatProfile || null,
        },
        {
          withCredentials: true,
          responseType: "blob",
        }
      );

      const pdfBlob = new Blob([response.data], { type: "application/pdf" });
      const url = URL.createObjectURL(pdfBlob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${analysis.fileName || "resume"}_ats_resume.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch (apiError) {
      setError(
        apiError.response?.data?.message ||
          "Failed to generate improved ATS PDF."
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-16">
      <Navbar />

      <section className="max-w-4xl mx-auto px-4 mt-8">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-white p-6 md:p-8 shadow-lg border border-gray-200"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Resume AI Studio
          </h1>
          <p className="mt-2 text-gray-600">
            Upload your CV, get ATS suggestions, and download an AI-improved PDF.
          </p>

          <div className="mt-6 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6">
            <label className="flex flex-col items-center justify-center text-center cursor-pointer">
              <FileUp className="w-8 h-8 text-gray-700" />
              <span className="mt-2 font-medium text-gray-800">
                {resumeFile ? resumeFile.name : "Choose your resume (PDF/DOCX/TXT)"}
              </span>
              <span className="text-sm text-gray-500 mt-1">Max size 5MB</span>
              <input
                type="file"
                accept=".pdf,.docx,.txt"
                className="hidden"
                onChange={onFileChange}
              />
            </label>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 disabled:opacity-70"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyze with AI
                </>
              )}
            </button>

            <button
              onClick={handleDownloadImprovedPdf}
              disabled={isDownloading || !analysis?.improvedResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-70"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Building PDF...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Improve via AI and Download PDF
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="mt-4 text-sm text-rose-600 font-medium">{error}</p>
          )}
        </MotionDiv>

        {analysis && (
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl bg-white p-6 md:p-8 shadow-lg border border-gray-200 mt-6"
          >
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="text-xl font-bold text-gray-900">ATS Analysis</h2>
              <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2">
                <Target className="w-4 h-4 text-gray-700" />
                <span className={`font-bold ${scoreColor}`}>
                  ATS Score: {analysis.atsScore || 0}/100
                </span>
              </div>
            </div>

            <p className="mt-4 text-gray-700">{analysis.summary}</p>

            <div className="mt-5">
              <h3 className="font-semibold text-gray-900 mb-2">Improvement Suggestions</h3>
              <ul className="space-y-2">
                {(analysis.suggestions || []).map((suggestion, index) => (
                  <li
                    key={`${suggestion}-${index}`}
                    className="rounded-lg bg-gray-50 border border-gray-200 p-3 text-gray-700"
                  >
                    {index + 1}. {suggestion}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                AI Improved ATS Resume Preview
              </h3>
              <textarea
                value={analysis.improvedResume || ""}
                readOnly
                rows={14}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-sm text-gray-800 resize-y"
              />
            </div>
          </MotionDiv>
        )}
      </section>
    </div>
  );
};

export default UploadResume;

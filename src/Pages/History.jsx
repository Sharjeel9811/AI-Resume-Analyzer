import axios from "axios";
import { motion } from "framer-motion";
import { Download, FileText, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const ANALYSIS_HISTORY_PREFIX = "resume_analysis_history";

const getHistoryKey = (userData) => {
  const userIdentifier = userData?._id || userData?.email || "guest";
  return `${ANALYSIS_HISTORY_PREFIX}:${userIdentifier}`;
};

const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return date.toLocaleString();
};

const History = () => {
  const MotionDiv = motion.div;
  const navigate = useNavigate();
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const userData = useSelector((state) => state.user?.userdata);

  const [historyItems, setHistoryItems] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [isDownloadingId, setIsDownloadingId] = useState("");
  const [error, setError] = useState("");

  const historyStorageKey = useMemo(() => getHistoryKey(userData), [userData]);

  useEffect(() => {
    if (!userData) {
      navigate("/auth");
      return;
    }

    try {
      const raw = localStorage.getItem(historyStorageKey);
      if (!raw) {
        setHistoryItems([]);
        return;
      }

      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        setHistoryItems([]);
        return;
      }

      setHistoryItems(parsed);
    } catch {
      setHistoryItems([]);
    }
  }, [historyStorageKey, navigate, userData]);

  const clearHistory = () => {
    localStorage.removeItem(historyStorageKey);
    setHistoryItems([]);
    setExpandedId(null);
  };

  const handleDownloadFromHistory = async (item) => {
    if (!item?.improvedResume) {
      setError("No improved resume available for this history item.");
      return;
    }

    try {
      setError("");
      setIsDownloadingId(item.id);

      const response = await axios.post(
        `${serverUrl}/api/user/download-improved-resume`,
        {
          improvedResume: item.improvedResume,
          fileName: item.fileName || "resume",
          suggestions: item.suggestions || [],
          formatProfile: item.formatProfile || null,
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
      anchor.download = `${item.fileName || "resume"}_ats_resume.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch (apiError) {
      setError(
        apiError.response?.data?.message ||
          "Failed to generate improved ATS PDF from history."
      );
    } finally {
      setIsDownloadingId("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-16">
      <Navbar />

      <section className="max-w-5xl mx-auto px-4 mt-8">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-white border border-gray-200 p-6 md:p-8 shadow-lg"
        >
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Resume Analysis History
              </h1>
              <p className="text-gray-600 mt-1">
                Review past ATS analyses and download improved resume PDFs again.
              </p>
            </div>

            <button
              onClick={clearHistory}
              disabled={historyItems.length === 0}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-rose-600 text-white font-medium hover:bg-rose-700 disabled:opacity-60"
            >
              <Trash2 className="w-4 h-4" />
              Clear History
            </button>
          </div>

          {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}

          {historyItems.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-gray-300 p-8 text-center bg-gray-50">
              <FileText className="w-8 h-8 mx-auto text-gray-500" />
              <p className="mt-3 text-gray-700 font-medium">No analysis history yet</p>
              <button
                onClick={() => navigate("/upload")}
                className="mt-4 rounded-lg px-4 py-2 bg-gray-900 text-white font-medium hover:bg-gray-800"
              >
                Analyze a Resume
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {historyItems.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <div key={item.id} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {item.fileName || "Resume"}
                        </p>
                        <p className="text-sm text-gray-600">
                          {formatDate(item.createdAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="rounded-full bg-white border border-gray-300 px-3 py-1 text-sm font-semibold text-gray-800">
                          ATS: {item.atsScore || 0}/100
                        </span>

                        <button
                          onClick={() => setExpandedId(isExpanded ? null : item.id)}
                          className="rounded-lg px-3 py-2 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800"
                        >
                          {isExpanded ? "Hide" : "View"}
                        </button>

                        <button
                          onClick={() => handleDownloadFromHistory(item)}
                          disabled={isDownloadingId === item.id}
                          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 disabled:opacity-60"
                        >
                          <Download className="w-4 h-4" />
                          {isDownloadingId === item.id ? "Downloading..." : "Download PDF"}
                        </button>
                      </div>
                    </div>

                    {isExpanded ? (
                      <div className="mt-4 space-y-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">Summary</h3>
                          <p className="text-gray-700 mt-1">{item.summary || "No summary"}</p>
                        </div>

                        <div>
                          <h3 className="font-semibold text-gray-900">Suggestions</h3>
                          <ul className="mt-2 space-y-2">
                            {(item.suggestions || []).map((suggestion, index) => (
                              <li
                                key={`${item.id}-suggestion-${index}`}
                                className="rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-700"
                              >
                                {index + 1}. {suggestion}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}
        </MotionDiv>
      </section>
    </div>
  );
};

export default History;

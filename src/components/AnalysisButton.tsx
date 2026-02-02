"use client";

/**
 * AnalysisButton Component
 * Triggers the resume analysis with loading states
 */

import { useCallback } from "react";
import { useAnalyzerStore } from "@/store/useAnalyzerStore";
import { loadModel } from "@/lib/embeddings";
import { analyzeResume } from "@/lib/scoring";

export function AnalysisButton() {
  const {
    resumeText,
    jobDescription,
    status,
    setStatus,
    setProgress,
    setError,
    setAnalysisResult,
  } = useAnalyzerStore();

  const canAnalyze =
    resumeText.trim().length > 0 && jobDescription.trim().length > 0;
  const isProcessing = status === "loading-model" || status === "analyzing";

  const handleAnalyze = useCallback(async () => {
    if (!canAnalyze || isProcessing) return;

    try {
      // Step 1: Load the ML model
      setStatus("loading-model");
      setProgress(10, "Loading AI model...");
      setError(null);

      console.log("Starting model load...");
      await loadModel();
      console.log("Model loaded successfully");
      setProgress(30, "Model loaded successfully");

      // Step 2: Analyze the resume
      setStatus("analyzing");
      setProgress(50, "Analyzing resume...");

      console.log("Starting resume analysis...");
      const result = await analyzeResume(resumeText, jobDescription);
      console.log("Analysis complete:", result);

      setProgress(100, "Analysis complete");
      setAnalysisResult(result);
      setStatus("complete");
    } catch (err) {
      console.error("Analysis error:", err);
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(`Analysis failed: ${errorMessage}. Please try again.`);
      setStatus("error");
    }
  }, [
    canAnalyze,
    isProcessing,
    resumeText,
    jobDescription,
    setStatus,
    setProgress,
    setError,
    setAnalysisResult,
  ]);

  return (
    <button
      onClick={handleAnalyze}
      disabled={!canAnalyze || isProcessing}
      className={`
        w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all
        flex items-center justify-center gap-3
        ${
          canAnalyze && !isProcessing
            ? "bg-gradient-to-r from-emerald-500 via-cyan-500 to-purple-500 hover:from-emerald-400 hover:via-cyan-400 hover:to-purple-400 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transform hover:-translate-y-1 hover:scale-[1.02]"
            : "bg-white/5 text-gray-600 cursor-not-allowed border border-white/10"
        }
      `}
    >
      {isProcessing ? (
        <>
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>
            {status === "loading-model"
              ? "Loading AI Magic..."
              : "Analyzing Vibes..."}
          </span>
        </>
      ) : (
        <>
          <span className="text-xl">🚀</span>
          <span>Analyze My Resume</span>
        </>
      )}
    </button>
  );
}

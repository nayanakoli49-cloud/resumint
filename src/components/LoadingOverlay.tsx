"use client";

/**
 * LoadingOverlay Component
 * Full-screen loading overlay with progress
 */

import { useAnalyzerStore } from "@/store/useAnalyzerStore";

export function LoadingOverlay() {
  const { status, progress, progressMessage } = useAnalyzerStore();

  const isLoading =
    status === "loading-model" ||
    status === "analyzing" ||
    status === "parsing";

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center">
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4 text-center border border-white/10">
        {/* Animated icon */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full" />
          <div className="absolute inset-0 border-4 border-transparent border-t-emerald-500 border-r-cyan-500 rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl animate-pulse">
              {status === "loading-model" && "🧠"}
              {status === "analyzing" && "✨"}
              {status === "parsing" && "📄"}
            </span>
          </div>
        </div>

        {/* Status text */}
        <h3 className="text-xl font-bold text-white mb-2">
          {status === "loading-model" && "Loading AI Brain"}
          {status === "analyzing" && "Analyzing Your Vibes"}
          {status === "parsing" && "Reading Your Resume"}
        </h3>
        <p className="text-gray-400 mb-6">
          {progressMessage || "Hang tight, magic in progress..."}
        </p>

        {/* Progress bar */}
        <div className="w-full bg-white/10 rounded-full h-2 mb-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-emerald-500 via-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-500">{progress}% complete</p>

        {/* Privacy note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
          <span>🔒</span>
          <span>All processing happens on your device</span>
        </div>
      </div>
    </div>
  );
}

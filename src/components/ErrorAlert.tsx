"use client";

/**
 * ErrorAlert Component
 * Displays error messages with dismiss functionality
 */

import { useAnalyzerStore } from "@/store/useAnalyzerStore";

export function ErrorAlert() {
  const { error, setError } = useAnalyzerStore();

  if (!error) return null;

  return (
    <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 mb-6 flex items-start gap-3">
      <div className="flex-shrink-0">
        <span className="text-xl">⚠️</span>
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-red-400">{error}</p>
      </div>
      <button
        onClick={() => setError(null)}
        className="flex-shrink-0 text-red-400/60 hover:text-red-400 transition-colors"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
}

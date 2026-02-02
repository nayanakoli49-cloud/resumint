"use client";

/**
 * JobDescriptionInput Component
 * Text area for job description with character counter and example JD
 */

import { useState, useCallback } from "react";
import { useAnalyzerStore } from "@/store/useAnalyzerStore";

const EXAMPLE_JD = `Senior Full Stack Developer

About the Role:
We are looking for a Senior Full Stack Developer to join our engineering team. You will be responsible for building scalable web applications and working across the entire stack.

Requirements:
• 5+ years of experience in software development
• Strong proficiency in JavaScript/TypeScript
• Experience with React.js and Next.js
• Backend experience with Node.js and Express
• Database experience with PostgreSQL and MongoDB
• Understanding of RESTful APIs and GraphQL
• Experience with cloud platforms (AWS, GCP, or Azure)
• Familiarity with Docker and Kubernetes
• Experience with CI/CD pipelines
• Strong problem-solving skills
• Excellent communication abilities

Nice to Have:
• Experience with TensorFlow or PyTorch
• Knowledge of machine learning concepts
• Experience with Redis and message queues
• Contributions to open source projects

Benefits:
• Competitive salary
• Remote work flexibility
• Health insurance
• Learning and development budget`;

const MAX_CHARS = 5000;

export function JobDescriptionInput() {
  const { jobDescription, setJobDescription } = useAnalyzerStore();
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value;
      if (value.length <= MAX_CHARS) {
        setJobDescription(value);
      }
    },
    [setJobDescription],
  );

  const handleLoadExample = useCallback(() => {
    setJobDescription(EXAMPLE_JD);
  }, [setJobDescription]);

  const handleClear = useCallback(() => {
    setJobDescription("");
  }, [setJobDescription]);

  const charCount = jobDescription.length;
  const charPercentage = (charCount / MAX_CHARS) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          {jobDescription && (
            <button
              onClick={handleClear}
              className="text-xs text-gray-500 hover:text-red-400 transition-colors"
            >
              Clear
            </button>
          )}
          <button
            onClick={handleLoadExample}
            className="text-xs text-purple-400 hover:text-purple-300 font-semibold transition-colors flex items-center gap-1"
          >
            <span>✨</span> Load Example
          </button>
        </div>
      </div>

      <div
        className={`relative rounded-2xl border-2 transition-colors bg-black/20 ${
          isFocused ? "border-purple-500/50" : "border-white/10"
        }`}
      >
        <textarea
          id="job-description"
          value={jobDescription}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Paste the job description here..."
          className="w-full h-64 p-4 text-white placeholder-gray-600 bg-transparent resize-none focus:outline-none rounded-2xl"
        />

        {/* Character counter */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${
                charPercentage > 90
                  ? "bg-red-500"
                  : charPercentage > 70
                    ? "bg-yellow-500"
                    : "bg-gradient-to-r from-purple-500 to-pink-500"
              }`}
              style={{ width: `${Math.min(charPercentage, 100)}%` }}
            />
          </div>
          <span
            className={`text-xs ${charPercentage > 90 ? "text-red-400" : "text-gray-500"}`}
          >
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()}
          </span>
        </div>
      </div>

      {charCount > 0 && (
        <p className="text-xs text-gray-500">
          📝 {jobDescription.split(/\s+/).filter((w) => w).length} words
        </p>
      )}
    </div>
  );
}

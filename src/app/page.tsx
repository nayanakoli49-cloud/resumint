"use client";

/**
 * ResuMint - Gen-Z Resume Analyzer
 * Fresh, modern resume analysis with AI vibes ✨
 */

import {
  FileUpload,
  JobDescriptionInput,
  AnalysisButton,
  ResultsDashboard,
  LoadingOverlay,
  ErrorAlert,
} from "@/components";
import { useAnalyzerStore } from "@/store/useAnalyzerStore";

export default function Home() {
  const { status, analysisResult, resetAnalysis } = useAnalyzerStore();
  const showResults = status === "complete" && analysisResult;

  return (
    <>
      <LoadingOverlay />

      <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
        {/* Animated Background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute top-1/2 -left-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />
          <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-cyan-500/20 rounded-full blur-[100px] animate-pulse delay-500" />
        </div>

        {/* Header */}
        <header className="relative z-40 border-b border-white/10 backdrop-blur-xl bg-black/20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Logo */}
                <div className="relative">
                  <div className="w-11 h-11 bg-gradient-to-br from-emerald-400 via-cyan-400 to-purple-500 rounded-2xl flex items-center justify-center rotate-3 hover:rotate-6 transition-transform">
                    <span className="text-2xl">🍃</span>
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping" />
                </div>
                <div>
                  <h1 className="text-xl font-black bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    ResuMint
                  </h1>
                  <p className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">
                    AI-Powered • Free Forever
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {showResults && (
                  <button
                    onClick={resetAnalysis}
                    className="text-sm text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1.5 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20 hover:border-emerald-500/40 transition-all"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Try Again
                  </button>
                )}
                <div className="flex items-center gap-1.5 text-xs text-emerald-400/80 bg-emerald-500/10 px-3 py-2 rounded-full border border-emerald-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="font-medium">100% On-Device</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="relative flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero Section */}
          {!showResults && (
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 via-emerald-500/10 to-cyan-500/10 border border-white/10 rounded-full px-4 py-1.5 mb-6">
                <span className="text-sm">✨</span>
                <span className="text-xs font-semibold text-gray-400">
                  No signup needed • No data stored
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
                Land Your Dream Job
                <br />
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  with AI Superpowers
                </span>
              </h2>

              <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
                Drop your resume, paste the job posting, and let our AI analyze
                the vibe match. Get instant feedback to make your application
                hit different. 💯
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap justify-center gap-3">
                <FeaturePill emoji="🧠" text="AI Analysis" color="purple" />
                <FeaturePill emoji="🔒" text="Private AF" color="emerald" />
                <FeaturePill emoji="⚡" text="Instant Results" color="cyan" />
                <FeaturePill emoji="🎯" text="ATS Optimized" color="pink" />
              </div>
            </div>
          )}

          {/* Error Alert */}
          <ErrorAlert />

          {/* Input Section */}
          {!showResults && (
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-3xl border border-white/10 p-6 hover:border-emerald-500/30 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-xl flex items-center justify-center text-lg shadow-lg shadow-emerald-500/25">
                      📄
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        Drop Your Resume
                      </h3>
                      <p className="text-xs text-gray-500">
                        PDF format • Max 10MB
                      </p>
                    </div>
                  </div>
                  <FileUpload />
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-3xl border border-white/10 p-6 hover:border-purple-500/30 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-lg shadow-lg shadow-purple-500/25">
                      💼
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        Paste Job Description
                      </h3>
                      <p className="text-xs text-gray-500">
                        Copy from any job posting
                      </p>
                    </div>
                  </div>
                  <JobDescriptionInput />
                </div>
              </div>
            </div>
          )}

          {/* Analyze Button */}
          {!showResults && (
            <div className="max-w-md mx-auto mb-16">
              <AnalysisButton />
            </div>
          )}

          {/* Results Dashboard */}
          <ResultsDashboard />

          {/* How It Works */}
          {!showResults && (
            <div className="mt-16 pt-12 border-t border-white/10">
              <div className="text-center mb-10">
                <span className="text-3xl mb-4 block">🚀</span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  How ResuMint Works
                </h3>
                <p className="text-gray-500">Four steps to resume perfection</p>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                <StepCard
                  number={1}
                  emoji="📤"
                  title="Upload"
                  description="Drop your resume PDF — we'll handle the rest"
                  color="emerald"
                />
                <StepCard
                  number={2}
                  emoji="📋"
                  title="Paste JD"
                  description="Copy that job posting you're eyeing"
                  color="cyan"
                />
                <StepCard
                  number={3}
                  emoji="🤖"
                  title="AI Magic"
                  description="TensorFlow.js analyzes the vibe match"
                  color="purple"
                />
                <StepCard
                  number={4}
                  emoji="📊"
                  title="Level Up"
                  description="Get your score and pro tips instantly"
                  color="pink"
                />
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="relative border-t border-white/10 bg-black/20 backdrop-blur-sm mt-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="text-emerald-400">🍃</span>
                  <span className="font-semibold text-gray-400">ResuMint</span>
                </div>
                <span className="text-gray-700">•</span>
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <svg
                    className="w-4 h-4 text-emerald-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span>Your data stays on your device</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Built with</span>
                <span className="text-red-400">❤️</span>
                <span>using Next.js & TensorFlow.js</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

function FeaturePill({
  emoji,
  text,
  color,
}: {
  emoji: string;
  text: string;
  color: string;
}) {
  const colorClasses: Record<string, string> = {
    purple:
      "from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-300",
    emerald:
      "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-300",
    cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-300",
    pink: "from-pink-500/20 to-pink-500/5 border-pink-500/30 text-pink-300",
  };

  return (
    <div
      className={`flex items-center gap-2 bg-gradient-to-r ${colorClasses[color]} border rounded-full px-4 py-2`}
    >
      <span>{emoji}</span>
      <span className="text-sm font-semibold">{text}</span>
    </div>
  );
}

function StepCard({
  number,
  emoji,
  title,
  description,
  color,
}: {
  number: number;
  emoji: string;
  title: string;
  description: string;
  color: string;
}) {
  const colorClasses: Record<string, string> = {
    emerald: "from-emerald-400 to-cyan-400 shadow-emerald-500/25",
    cyan: "from-cyan-400 to-blue-400 shadow-cyan-500/25",
    purple: "from-purple-400 to-pink-400 shadow-purple-500/25",
    pink: "from-pink-400 to-rose-400 shadow-pink-500/25",
  };

  return (
    <div className="group text-center">
      <div className="relative inline-block mb-4">
        <div
          className={`w-16 h-16 bg-gradient-to-br ${colorClasses[color]} rounded-2xl flex items-center justify-center mx-auto shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
        >
          <span className="text-2xl">{emoji}</span>
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
          <span className="text-xs font-bold text-white">{number}</span>
        </div>
      </div>
      <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}

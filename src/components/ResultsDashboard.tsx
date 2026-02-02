"use client";

/**
 * ResultsDashboard Component
 * Displays comprehensive analysis results
 */

import { useAnalyzerStore } from "@/store/useAnalyzerStore";
import { ScoreGauge } from "./ScoreGauge";
import { ProgressBar } from "./ProgressBar";
import { SkillBadgeList } from "./SkillBadge";

export function ResultsDashboard() {
  const { analysisResult, status } = useAnalyzerStore();

  if (status !== "complete" || !analysisResult) {
    return null;
  }

  const {
    atsScore,
    skillMatchRate,
    keywordDensity,
    readabilityScore,
    formatQuality,
    matchedSkills,
    missingSkills,
    resumeSkills,
    keywordsFound,
    keywordsMissing,
    suggestions,
    breakdown,
  } = analysisResult;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="text-center">
        <span className="text-4xl mb-2 block">🎉</span>
        <h2 className="text-2xl font-bold text-white">Analysis Complete!</h2>
        <p className="text-gray-400 mt-1">
          Here&apos;s the vibe check on your resume
        </p>
      </div>

      {/* Main Score */}
      <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-3xl border border-white/10 p-8">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="shrink-0">
            <ScoreGauge score={atsScore} size="lg" />
          </div>

          {/* Score Breakdown */}
          <div className="flex-1 w-full space-y-4">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span>📊</span> Score Breakdown
            </h3>
            {breakdown.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="flex-1">
                  <ProgressBar
                    label={item.label}
                    value={item.score}
                    size="sm"
                  />
                </div>
                <div className="text-xs text-gray-500 w-16 text-right">
                  ×{item.weight.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Skill Match" value={skillMatchRate} icon="skills" />
        <MetricCard label="Keywords" value={keywordDensity} icon="keywords" />
        <MetricCard
          label="Readability"
          value={readabilityScore}
          icon="readability"
        />
        <MetricCard label="Format" value={formatQuality} icon="format" />
      </div>

      {/* Skills Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 rounded-2xl border border-emerald-500/20 p-6">
          <SkillBadgeList
            title="✅ Skills That Hit"
            skills={matchedSkills}
            variant="matched"
            emptyMessage="No matching skills found"
          />
        </div>
        <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 rounded-2xl border border-red-500/20 p-6">
          <SkillBadgeList
            title="📝 Skills to Add"
            skills={missingSkills}
            variant="missing"
            emptyMessage="Great! No critical skills missing"
            maxDisplay={10}
          />
        </div>
      </div>

      {/* Keywords Section */}
      <div className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/10 p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span>🎯</span> Keywords Analysis
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-400 mb-3">
              ✅ Found in Resume ({keywordsFound.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {keywordsFound.slice(0, 15).map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 text-xs font-medium bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30"
                >
                  {kw}
                </span>
              ))}
              {keywordsFound.length > 15 && (
                <span className="px-3 py-1 text-xs text-gray-500">
                  +{keywordsFound.length - 15} more
                </span>
              )}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 mb-3">
              ⚠️ Missing Keywords ({keywordsMissing.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {keywordsMissing.slice(0, 15).map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded-full border border-red-500/30"
                >
                  {kw}
                </span>
              ))}
              {keywordsMissing.length > 15 && (
                <span className="px-3 py-1 text-xs text-gray-500">
                  +{keywordsMissing.length - 15} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Your Skills */}
      <div className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/10 p-6">
        <SkillBadgeList
          title="📝 Your Resume Skills"
          skills={resumeSkills}
          variant="resume"
          emptyMessage="No recognized skills detected"
        />
      </div>

      {/* Suggestions */}
      <div className="bg-gradient-to-br from-purple-500/10 via-cyan-500/10 to-emerald-500/10 rounded-2xl border border-purple-500/20 p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span>💡</span>
          Pro Tips to Level Up
        </h3>
        <ul className="space-y-3">
          {suggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 text-white text-sm font-bold flex items-center justify-center">
                {index + 1}
              </span>
              <p className="text-gray-300 text-sm leading-relaxed">
                {suggestion}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * MetricCard Component
 * Individual metric display card
 */
interface MetricCardProps {
  label: string;
  value: number;
  icon: "skills" | "keywords" | "readability" | "format";
}

function MetricCard({ label, value, icon }: MetricCardProps) {
  const getColor = (v: number) => {
    if (v >= 80)
      return "text-emerald-400 bg-emerald-500/20 border-emerald-500/30";
    if (v >= 60) return "text-cyan-400 bg-cyan-500/20 border-cyan-500/30";
    if (v >= 40) return "text-yellow-400 bg-yellow-500/20 border-yellow-500/30";
    return "text-red-400 bg-red-500/20 border-red-500/30";
  };

  const emojis = {
    skills: "🎯",
    keywords: "🔑",
    readability: "📖",
    format: "✨",
  };

  const colorClasses = getColor(value);

  return (
    <div className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/10 p-4 hover:border-white/20 transition-all">
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 rounded-xl border ${colorClasses}`}>
          <span className="text-lg">{emojis[icon]}</span>
        </div>
        <span className="text-sm font-medium text-gray-400">{label}</span>
      </div>
      <p className="text-3xl font-black text-white">{value}%</p>
    </div>
  );
}

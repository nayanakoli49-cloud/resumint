"use client";

/**
 * SkillBadge Component
 * Displays a skill with visual indicator of match status
 */

interface SkillBadgeProps {
  skill: string;
  variant: "matched" | "missing" | "resume" | "neutral";
  priority?: "high" | "medium" | "low";
  size?: "sm" | "md";
}

export function SkillBadge({
  skill,
  variant,
  priority,
  size = "md",
}: SkillBadgeProps) {
  const baseClasses =
    "inline-flex items-center gap-1.5 font-medium rounded-full transition-colors";

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  const variantClasses = {
    matched: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
    missing: "bg-red-500/20 text-red-400 border border-red-500/30",
    resume: "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
    neutral: "bg-white/10 text-gray-400 border border-white/20",
  };

  const priorityIndicator = priority && (
    <span
      className={`w-1.5 h-1.5 rounded-full ${
        priority === "high"
          ? "bg-red-500"
          : priority === "medium"
            ? "bg-yellow-500"
            : "bg-gray-400"
      }`}
    />
  );

  const icon =
    variant === "matched" ? (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    ) : variant === "missing" ? (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
          clipRule="evenodd"
        />
      </svg>
    ) : null;

  return (
    <span
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`}
    >
      {icon}
      {skill}
      {priorityIndicator}
    </span>
  );
}

/**
 * SkillBadgeList Component
 * Displays a list of skills with a label
 */

interface SkillBadgeListProps {
  title: string;
  skills: string[];
  variant: "matched" | "missing" | "resume" | "neutral";
  emptyMessage?: string;
  maxDisplay?: number;
}

export function SkillBadgeList({
  title,
  skills,
  variant,
  emptyMessage = "No skills found",
  maxDisplay,
}: SkillBadgeListProps) {
  const displaySkills = maxDisplay ? skills.slice(0, maxDisplay) : skills;
  const remaining = maxDisplay ? skills.length - maxDisplay : 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-white">{title}</h4>
        <span className="text-xs text-gray-500">{skills.length} skills</span>
      </div>

      {skills.length === 0 ? (
        <p className="text-sm text-gray-500 italic">{emptyMessage}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {displaySkills.map((skill) => (
            <SkillBadge key={skill} skill={skill} variant={variant} />
          ))}
          {remaining > 0 && (
            <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-gray-400 bg-white/10 rounded-full border border-white/10">
              +{remaining} more
            </span>
          )}
        </div>
      )}
    </div>
  );
}

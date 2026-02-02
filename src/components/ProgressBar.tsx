"use client";

/**
 * ProgressBar Component
 * Horizontal progress bar with label and percentage
 */

interface ProgressBarProps {
  label: string;
  value: number;
  maxValue?: number;
  showPercentage?: boolean;
  color?: "blue" | "green" | "yellow" | "red" | "purple" | "auto";
  size?: "sm" | "md" | "lg";
}

export function ProgressBar({
  label,
  value,
  maxValue = 100,
  showPercentage = true,
  color = "auto",
  size = "md",
}: ProgressBarProps) {
  const percentage = Math.round((value / maxValue) * 100);

  // Auto color based on percentage
  const getAutoColor = (pct: number) => {
    if (pct >= 80) return "green";
    if (pct >= 60) return "blue";
    if (pct >= 40) return "yellow";
    return "red";
  };

  const activeColor = color === "auto" ? getAutoColor(percentage) : color;

  const colorClasses = {
    blue: "bg-gradient-to-r from-cyan-500 to-blue-500",
    green: "bg-gradient-to-r from-emerald-500 to-green-500",
    yellow: "bg-gradient-to-r from-yellow-500 to-orange-500",
    red: "bg-gradient-to-r from-red-500 to-pink-500",
    purple: "bg-gradient-to-r from-purple-500 to-pink-500",
  };

  const sizeClasses = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4",
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-400">{label}</span>
        {showPercentage && (
          <span className="text-sm font-bold text-white">{percentage}%</span>
        )}
      </div>
      <div
        className={`w-full bg-white/10 rounded-full overflow-hidden ${sizeClasses[size]}`}
      >
        <div
          className={`${sizeClasses[size]} ${colorClasses[activeColor]} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}

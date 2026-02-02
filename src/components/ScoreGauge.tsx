"use client";

/**
 * ScoreGauge Component
 * Animated circular gauge for displaying ATS score
 */

import { useEffect, useState } from "react";
import { getScoreInterpretation } from "@/lib/scoring";

interface ScoreGaugeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export function ScoreGauge({
  score,
  size = "lg",
  animated = true,
}: ScoreGaugeProps) {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score);

  useEffect(() => {
    if (!animated) {
      setDisplayScore(score);
      return;
    }

    // Animate the score counting up
    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(score, Math.round(increment * step));
      setDisplayScore(current);

      if (step >= steps) {
        clearInterval(timer);
        setDisplayScore(score);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score, animated]);

  const interpretation = getScoreInterpretation(score);

  // Size configurations
  const sizeConfig = {
    sm: { outer: 100, stroke: 8, fontSize: "text-2xl", labelSize: "text-xs" },
    md: { outer: 150, stroke: 12, fontSize: "text-4xl", labelSize: "text-sm" },
    lg: {
      outer: 200,
      stroke: 16,
      fontSize: "text-5xl",
      labelSize: "text-base",
    },
  };

  const config = sizeConfig[size];
  const radius = (config.outer - config.stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (displayScore / 100) * circumference;
  const offset = circumference - progress;

  // Color based on score - updated for dark theme with vibrant gradients
  const getColor = (s: number) => {
    if (s >= 80)
      return { stroke: "url(#greenGradient)", text: "#10B981", emoji: "🔥" }; // Green
    if (s >= 60)
      return { stroke: "url(#blueGradient)", text: "#06B6D4", emoji: "✨" }; // Cyan
    if (s >= 40)
      return { stroke: "url(#yellowGradient)", text: "#F59E0B", emoji: "💪" }; // Yellow
    return { stroke: "url(#redGradient)", text: "#EF4444", emoji: "📈" }; // Red
  };

  const colors = getColor(displayScore);

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative"
        style={{ width: config.outer, height: config.outer }}
      >
        <svg
          className="transform -rotate-90"
          width={config.outer}
          height={config.outer}
        >
          {/* Gradient definitions */}
          <defs>
            <linearGradient
              id="greenGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
            <linearGradient
              id="blueGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient
              id="yellowGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
            <linearGradient
              id="redGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>

          {/* Background circle */}
          <circle
            cx={config.outer / 2}
            cy={config.outer / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={config.stroke}
          />
          {/* Progress circle */}
          <circle
            cx={config.outer / 2}
            cy={config.outer / 2}
            r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={config.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>

        {/* Score display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`${config.fontSize} font-black`}
            style={{ color: colors.text }}
          >
            {displayScore}
          </span>
          <span className="text-gray-500 text-xs">out of 100</span>
        </div>
      </div>

      {/* Label */}
      <div className="text-center">
        <p
          className={`font-bold ${config.labelSize} text-white flex items-center justify-center gap-1`}
        >
          <span>{getColor(displayScore).emoji}</span>
          <span>{interpretation.label}</span>
        </p>
        <p className="text-gray-500 text-xs mt-0.5">
          {interpretation.description}
        </p>
      </div>
    </div>
  );
}

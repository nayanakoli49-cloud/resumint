/**
 * ATS Scoring Engine
 * Calculates comprehensive resume score based on multiple weighted factors
 */

import { calculateSemanticSimilarity } from "./embeddings";
import {
  extractSkillsFromText,
  calculateSkillMatch,
  findMissingSkills,
  categorizeSkills,
  getSkillPriority,
} from "./skills";
import {
  calculateReadabilityScore,
  calculateKeywordDensity,
  analyzeFormatQuality,
  extractKeywords,
} from "../utils/textProcessing";

export interface AnalysisResult {
  atsScore: number;
  semanticSimilarity: number;
  skillMatchRate: number;
  keywordDensity: number;
  readabilityScore: number;
  formatQuality: number;
  resumeSkills: string[];
  jdSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  categorizedSkills: Record<string, string[]>;
  keywordsFound: string[];
  keywordsMissing: string[];
  suggestions: string[];
  breakdown: {
    label: string;
    score: number;
    weight: number;
    contribution: number;
  }[];
}

// Scoring weights configuration
const SCORING_WEIGHTS = {
  semanticSimilarity: 0.35,
  skillMatchRate: 0.3,
  keywordDensity: 0.15,
  readabilityScore: 0.1,
  formatQuality: 0.1,
};

/**
 * Perform comprehensive resume analysis
 */
export async function analyzeResume(
  resumeText: string,
  jobDescription: string,
): Promise<AnalysisResult> {
  // Extract skills from both texts
  const resumeSkills = extractSkillsFromText(resumeText);
  const jdSkills = extractSkillsFromText(jobDescription);

  // Calculate semantic similarity using embeddings
  const semanticSimilarity = await calculateSemanticSimilarity(
    resumeText,
    jobDescription,
  );

  // Calculate skill match rate
  const skillMatchRate = calculateSkillMatch(resumeSkills, jdSkills);

  // Find matched and missing skills
  const resumeSkillsLower = new Set(resumeSkills.map((s) => s.toLowerCase()));
  const matchedSkills = jdSkills.filter((s) =>
    resumeSkillsLower.has(s.toLowerCase()),
  );
  const missingSkills = findMissingSkills(resumeSkills, jdSkills);

  // Categorize skills
  const categorizedSkills = categorizeSkills(resumeSkills);

  // Extract keywords and calculate density
  const jdKeywords = extractKeywords(jobDescription);
  const keywordsFound = jdKeywords.filter((kw) =>
    resumeText.toLowerCase().includes(kw.toLowerCase()),
  );
  const keywordsMissing = jdKeywords.filter(
    (kw) => !resumeText.toLowerCase().includes(kw.toLowerCase()),
  );
  const keywordDensity =
    jdKeywords.length > 0
      ? (keywordsFound.length / jdKeywords.length) * 100
      : 100;

  // Calculate readability score
  const readabilityScore = calculateReadabilityScore(resumeText);

  // Analyze format quality
  const formatQuality = analyzeFormatQuality(resumeText);

  // Calculate weighted ATS score
  const breakdown = [
    {
      label: "Semantic Match",
      score: semanticSimilarity,
      weight: SCORING_WEIGHTS.semanticSimilarity,
      contribution: semanticSimilarity * SCORING_WEIGHTS.semanticSimilarity,
    },
    {
      label: "Skill Match",
      score: skillMatchRate,
      weight: SCORING_WEIGHTS.skillMatchRate,
      contribution: skillMatchRate * SCORING_WEIGHTS.skillMatchRate,
    },
    {
      label: "Keywords",
      score: keywordDensity,
      weight: SCORING_WEIGHTS.keywordDensity,
      contribution: keywordDensity * SCORING_WEIGHTS.keywordDensity,
    },
    {
      label: "Readability",
      score: readabilityScore,
      weight: SCORING_WEIGHTS.readabilityScore,
      contribution: readabilityScore * SCORING_WEIGHTS.readabilityScore,
    },
    {
      label: "Format",
      score: formatQuality,
      weight: SCORING_WEIGHTS.formatQuality,
      contribution: formatQuality * SCORING_WEIGHTS.formatQuality,
    },
  ];

  const atsScore = Math.round(
    breakdown.reduce((sum, item) => sum + item.contribution, 0),
  );

  // Generate improvement suggestions
  const suggestions = generateSuggestions({
    atsScore,
    semanticSimilarity,
    skillMatchRate,
    keywordDensity,
    readabilityScore,
    formatQuality,
    missingSkills,
    keywordsMissing,
    resumeText,
  });

  return {
    atsScore,
    semanticSimilarity: Math.round(semanticSimilarity),
    skillMatchRate,
    keywordDensity: Math.round(keywordDensity),
    readabilityScore: Math.round(readabilityScore),
    formatQuality: Math.round(formatQuality),
    resumeSkills,
    jdSkills,
    matchedSkills,
    missingSkills,
    categorizedSkills,
    keywordsFound,
    keywordsMissing,
    suggestions,
    breakdown,
  };
}

/**
 * Generate actionable improvement suggestions based on analysis
 */
function generateSuggestions(data: {
  atsScore: number;
  semanticSimilarity: number;
  skillMatchRate: number;
  keywordDensity: number;
  readabilityScore: number;
  formatQuality: number;
  missingSkills: string[];
  keywordsMissing: string[];
  resumeText: string;
}): string[] {
  const suggestions: string[] = [];

  // Semantic similarity suggestions
  if (data.semanticSimilarity < 60) {
    suggestions.push(
      "Your resume content doesn't closely align with the job description. Consider rewriting your summary and experience sections to better reflect the role's requirements.",
    );
  }

  // Skill match suggestions
  if (data.skillMatchRate < 50) {
    const highPriorityMissing = data.missingSkills
      .filter((s) => getSkillPriority(s) === "high")
      .slice(0, 3);

    if (highPriorityMissing.length > 0) {
      suggestions.push(
        `Add these critical missing skills if you have experience with them: ${highPriorityMissing.join(", ")}`,
      );
    }
  } else if (data.skillMatchRate < 75) {
    const missingPreview = data.missingSkills.slice(0, 3);
    if (missingPreview.length > 0) {
      suggestions.push(
        `Consider highlighting experience with: ${missingPreview.join(", ")}`,
      );
    }
  }

  // Keyword suggestions
  if (data.keywordDensity < 50 && data.keywordsMissing.length > 0) {
    const topKeywords = data.keywordsMissing.slice(0, 5);
    suggestions.push(
      `Include these important keywords from the job description: ${topKeywords.join(", ")}`,
    );
  }

  // Readability suggestions
  if (data.readabilityScore < 60) {
    suggestions.push(
      "Improve readability by using shorter sentences, bullet points, and avoiding jargon. Aim for clear, concise descriptions of your achievements.",
    );
  }

  // Format suggestions
  if (data.formatQuality < 60) {
    suggestions.push(
      "Improve your resume format: use consistent bullet points, clear section headers, and ensure proper spacing between sections.",
    );
  }

  // Length check
  const wordCount = data.resumeText.split(/\s+/).length;
  if (wordCount < 200) {
    suggestions.push(
      "Your resume appears too short. Consider adding more details about your experience, projects, and achievements.",
    );
  } else if (wordCount > 1500) {
    suggestions.push(
      "Your resume is quite lengthy. Consider condensing to highlight the most relevant experience for this specific role.",
    );
  }

  // Action verbs check
  const actionVerbs = [
    "led",
    "developed",
    "created",
    "implemented",
    "managed",
    "designed",
    "built",
    "achieved",
    "improved",
    "increased",
  ];
  const hasActionVerbs = actionVerbs.some((verb) =>
    data.resumeText.toLowerCase().includes(verb),
  );
  if (!hasActionVerbs) {
    suggestions.push(
      'Use strong action verbs to describe your achievements (e.g., "Led", "Developed", "Implemented", "Achieved", "Improved").',
    );
  }

  // Quantification check
  const hasNumbers =
    /\d+%|\d+\+|\$\d+|\d+ (users|customers|projects|team|members)/i.test(
      data.resumeText,
    );
  if (!hasNumbers) {
    suggestions.push(
      'Quantify your achievements where possible (e.g., "Increased sales by 25%", "Managed a team of 8", "Reduced load time by 40%").',
    );
  }

  // Overall score-based suggestions
  if (data.atsScore >= 80) {
    suggestions.unshift(
      "✨ Great job! Your resume is well-optimized for this position. Focus on tailoring your cover letter to stand out.",
    );
  } else if (data.atsScore >= 60) {
    suggestions.unshift(
      "Your resume is a decent match. Implementing the suggestions below could significantly improve your chances.",
    );
  } else {
    suggestions.unshift(
      "Your resume needs significant improvements to match this job description. Focus on the key areas below.",
    );
  }

  return suggestions;
}

/**
 * Get score interpretation
 */
export function getScoreInterpretation(score: number): {
  label: string;
  color: string;
  description: string;
} {
  if (score >= 80) {
    return {
      label: "Excellent",
      color: "text-green-600",
      description: "Your resume is highly optimized for this role",
    };
  } else if (score >= 60) {
    return {
      label: "Good",
      color: "text-blue-600",
      description: "Your resume matches well with some room for improvement",
    };
  } else if (score >= 40) {
    return {
      label: "Fair",
      color: "text-yellow-600",
      description: "Your resume partially matches the requirements",
    };
  } else {
    return {
      label: "Needs Work",
      color: "text-red-600",
      description: "Your resume needs significant tailoring for this role",
    };
  }
}

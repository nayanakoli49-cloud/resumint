/**
 * Text Processing Utilities
 * Functions for cleaning, analyzing, and extracting information from text
 */

/**
 * Clean and normalize text
 */
export function cleanText(text: string): string {
  return (
    text
      // Remove extra whitespace
      .replace(/\s+/g, " ")
      // Remove special characters but keep basic punctuation
      .replace(/[^\w\s.,;:!?@#$%&*()\-+=/'"]/g, "")
      // Normalize line breaks
      .replace(/\n+/g, "\n")
      .trim()
  );
}

/**
 * Extract sentences from text
 */
export function extractSentences(text: string): string[] {
  return text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/**
 * Calculate readability score using simplified Flesch-Kincaid
 * Returns score 0-100 (higher = more readable)
 */
export function calculateReadabilityScore(text: string): number {
  const sentences = extractSentences(text);
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  const syllables = countSyllables(text);

  if (sentences.length === 0 || words.length === 0) {
    return 50; // Default score for empty/minimal text
  }

  const avgWordsPerSentence = words.length / sentences.length;
  const avgSyllablesPerWord = syllables / words.length;

  // Flesch Reading Ease formula (modified for 0-100 scale)
  const rawScore =
    206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord;

  // Clamp to 0-100 range
  return Math.max(0, Math.min(100, rawScore));
}

/**
 * Count syllables in text (approximate)
 */
function countSyllables(text: string): number {
  const words = text.toLowerCase().split(/\s+/);
  let totalSyllables = 0;

  for (const word of words) {
    totalSyllables += countWordSyllables(word);
  }

  return totalSyllables;
}

/**
 * Count syllables in a single word
 */
function countWordSyllables(word: string): number {
  word = word.toLowerCase().replace(/[^a-z]/g, "");

  if (word.length <= 3) return 1;

  // Remove silent e
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "");
  word = word.replace(/^y/, "");

  // Count vowel groups
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

/**
 * Calculate keyword density (percentage of JD keywords found in resume)
 */
export function calculateKeywordDensity(
  resumeText: string,
  keywords: string[],
): number {
  if (keywords.length === 0) return 100;

  const resumeLower = resumeText.toLowerCase();
  const foundCount = keywords.filter((kw) =>
    resumeLower.includes(kw.toLowerCase()),
  ).length;

  return (foundCount / keywords.length) * 100;
}

/**
 * Extract important keywords from text
 */
export function extractKeywords(text: string): string[] {
  // Common stop words to filter out
  const stopWords = new Set([
    "a",
    "an",
    "the",
    "and",
    "or",
    "but",
    "in",
    "on",
    "at",
    "to",
    "for",
    "of",
    "with",
    "by",
    "from",
    "as",
    "is",
    "was",
    "are",
    "were",
    "been",
    "be",
    "have",
    "has",
    "had",
    "do",
    "does",
    "did",
    "will",
    "would",
    "could",
    "should",
    "may",
    "might",
    "must",
    "can",
    "this",
    "that",
    "these",
    "those",
    "i",
    "you",
    "he",
    "she",
    "it",
    "we",
    "they",
    "what",
    "which",
    "who",
    "when",
    "where",
    "why",
    "how",
    "all",
    "each",
    "every",
    "both",
    "few",
    "more",
    "most",
    "other",
    "some",
    "such",
    "no",
    "not",
    "only",
    "own",
    "same",
    "so",
    "than",
    "too",
    "very",
    "just",
    "also",
    "now",
    "our",
    "your",
    "their",
    "about",
    "into",
    "through",
    "during",
    "before",
    "after",
    "above",
    "below",
    "between",
    "under",
    "again",
    "further",
    "then",
    "once",
    "here",
    "there",
    "any",
    "up",
    "out",
    "if",
  ]);

  // Extract words, remove stop words, and count frequency
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  // Count word frequency
  const frequency = new Map<string, number>();
  for (const word of words) {
    frequency.set(word, (frequency.get(word) || 0) + 1);
  }

  // Sort by frequency and return top keywords
  return Array.from(frequency.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .map(([word]) => word);
}

/**
 * Analyze format quality of resume text
 */
export function analyzeFormatQuality(text: string): number {
  let score = 100;

  // Check for section headers (common resume sections)
  const sectionPatterns = [
    /experience|employment|work history/i,
    /education|academic/i,
    /skills|expertise|competencies/i,
    /summary|objective|profile/i,
  ];

  const sectionsFound = sectionPatterns.filter((p) => p.test(text)).length;
  if (sectionsFound < 2) {
    score -= 20; // Penalize for missing major sections
  }

  // Check for bullet points or list formatting
  const hasBullets = /[•\-\*]|\d+\./m.test(text);
  if (!hasBullets) {
    score -= 15; // Penalize for lack of structured content
  }

  // Check for contact information indicators
  const hasContactInfo = /@|phone|email|linkedin|github/i.test(text);
  if (!hasContactInfo) {
    score -= 10;
  }

  // Check for dates (indicates timeline/history)
  const hasDates =
    /\d{4}|\d{1,2}\/\d{1,2}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i.test(
      text,
    );
  if (!hasDates) {
    score -= 10;
  }

  // Check text length (too short or too long)
  const wordCount = text.split(/\s+/).length;
  if (wordCount < 100) {
    score -= 25; // Too short
  } else if (wordCount > 2000) {
    score -= 15; // Too long
  }

  // Check for excessive capitalization (might indicate poor formatting)
  const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length;
  if (capsRatio > 0.3) {
    score -= 10; // Too much capitalization
  }

  return Math.max(0, score);
}

/**
 * Extract email from text
 */
export function extractEmail(text: string): string | null {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const match = text.match(emailRegex);
  return match ? match[0] : null;
}

/**
 * Extract phone number from text
 */
export function extractPhone(text: string): string | null {
  const phoneRegex =
    /(?:\+?1[-.\s]?)?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}/;
  const match = text.match(phoneRegex);
  return match ? match[0] : null;
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

/**
 * Get word count
 */
export function getWordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

/**
 * Get character count (excluding spaces)
 */
export function getCharCount(text: string): number {
  return text.replace(/\s/g, "").length;
}

# AI Resume Analyzer - Copilot Instructions

## Project Overview
AI Resume Analyzer is a client-side ML application that analyzes resumes against job descriptions using TensorFlow.js. All ML inference runs in the browser for privacy.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- TensorFlow.js (Universal Sentence Encoder)
- PDF.js for resume parsing
- Zustand for state management

## Architecture
- `/src/app` - Next.js App Router pages
- `/src/components` - Reusable UI components
- `/src/lib` - ML logic, embeddings, scoring algorithms
- `/src/utils` - Text processing, PDF parsing utilities
- `/src/store` - Zustand state management

## Key Features
1. Resume PDF upload with text extraction
2. Job description input
3. AI-powered analysis using TensorFlow.js
4. ATS scoring (0-100) with multiple metrics
5. Skill matching and gap analysis
6. Actionable improvement suggestions

## Scoring Logic
```
ATS Score = (0.35 × Semantic Similarity) +
            (0.30 × Skill Match Rate) +
            (0.15 × Keyword Density) +
            (0.10 × Readability Score) +
            (0.10 × Format Quality)
```

## Privacy
All data processing happens client-side. No resume data is sent to external servers.

## Development Commands
- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run lint` - Run ESLint

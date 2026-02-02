# 🍃 ResuMint - AI Resume Analyzer

A modern, Gen-Z friendly AI-powered resume analyzer that runs entirely in your browser. Upload your resume, paste a job description, and get instant ATS scoring with actionable improvement suggestions.

![ResuMint](https://img.shields.io/badge/ResuMint-AI%20Resume%20Analyzer-10B981?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Features

- **🔒 100% Private** - All processing happens in your browser. No data is ever sent to external servers
- **🧠 AI-Powered Analysis** - Uses TensorFlow.js with Universal Sentence Encoder for semantic matching
- **📊 ATS Score** - Get a comprehensive 0-100 score with detailed breakdown
- **🎯 Skill Matching** - Identifies matched and missing skills from job descriptions
- **🔑 Keyword Analysis** - Finds important keywords present and missing in your resume
- **💡 Smart Suggestions** - Actionable tips to improve your resume

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **ML**: TensorFlow.js + Universal Sentence Encoder
- **PDF Parsing**: PDF.js
- **State Management**: Zustand

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/resumint.git
cd resumint

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📊 How Scoring Works

| Metric              | Weight | Description                         |
| ------------------- | ------ | ----------------------------------- |
| Semantic Similarity | 35%    | AI-powered meaning comparison       |
| Skill Match Rate    | 30%    | Percentage of required skills found |
| Keyword Density     | 15%    | Important keywords presence         |
| Readability Score   | 10%    | Text clarity and structure          |
| Format Quality      | 10%    | Resume formatting assessment        |

## 🏗️ Project Structure

```
src/
├── app/           # Next.js App Router pages
├── components/    # Reusable UI components
├── lib/           # Core ML logic (embeddings, scoring)
├── store/         # Zustand state management
└── utils/         # Utility functions (PDF parsing, text processing)
```

## 🌐 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/resumint)

No environment variables required - everything runs client-side!

## 📄 License

MIT License - feel free to use for personal or commercial purposes.

---

Made with 💚 by developers, for job seekers.

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResuMint | AI Resume Analyzer for Gen-Z",
  description:
    "Land your dream job with AI superpowers. Analyze your resume against job descriptions using TensorFlow.js. Get ATS scores, skill matching, and actionable suggestions. 100% private - all processing happens in your browser.",
  keywords: [
    "ResuMint",
    "resume analyzer",
    "ATS score",
    "job application",
    "skill matching",
    "TensorFlow.js",
    "AI resume",
    "Gen-Z jobs",
  ],
  authors: [{ name: "ResuMint" }],
  openGraph: {
    title: "ResuMint | AI Resume Analyzer",
    description: "Land your dream job with AI superpowers 🚀",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0f]`}>
        {children}
      </body>
    </html>
  );
}

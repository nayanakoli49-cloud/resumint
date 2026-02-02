"use client";

/**
 * FileUpload Component
 * Drag-and-drop PDF upload with validation and preview
 */

import { useCallback, useState } from "react";
import { useAnalyzerStore } from "@/store/useAnalyzerStore";
import { parsePDF, validatePDFFile, formatFileSize } from "@/utils/pdfParser";

export function FileUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const {
    resumeFile,
    resumeText,
    resumeFileName,
    setResumeFile,
    setResumeText,
    setResumeFileName,
    setError,
    setStatus,
    setProgress,
    status,
  } = useAnalyzerStore();

  const handleFile = useCallback(
    async (file: File) => {
      // Validate file
      const validation = validatePDFFile(file);
      if (!validation.valid) {
        setError(validation.error || "Invalid file");
        return;
      }

      setResumeFile(file);
      setResumeFileName(file.name);
      setStatus("parsing");
      setProgress(10, "Parsing PDF...");
      setError(null);

      try {
        const result = await parsePDF(file);
        setResumeText(result.text);
        setProgress(100, "PDF parsed successfully");
        setStatus("idle");
      } catch (err) {
        setError(
          "Failed to parse PDF. Please ensure the file is not corrupted or password-protected.",
        );
        setStatus("error");
        console.error("PDF parsing error:", err);
      }
    },
    [
      setResumeFile,
      setResumeText,
      setResumeFileName,
      setError,
      setStatus,
      setProgress,
    ],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile],
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile],
  );

  const handleRemove = useCallback(() => {
    setResumeFile(null);
    setResumeText("");
    setResumeFileName("");
    setStatus("idle");
    setError(null);
  }, [setResumeFile, setResumeText, setResumeFileName, setStatus, setError]);

  const isParsing = status === "parsing";

  if (resumeFile && resumeText) {
    return (
      <div className="border border-emerald-500/30 bg-emerald-500/10 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <span className="text-xl">✅</span>
            </div>
            <div>
              <p className="font-semibold text-white">{resumeFileName}</p>
              <p className="text-sm text-emerald-400/80">
                {formatFileSize(resumeFile.size)}
              </p>
            </div>
          </div>
          <button
            onClick={handleRemove}
            className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
            title="Remove file"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Text preview */}
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-400 mb-2">
            ✨ Extracted Text Preview:
          </p>
          <div className="bg-black/30 border border-white/10 rounded-xl p-3 max-h-32 overflow-y-auto">
            <p className="text-sm text-gray-400 whitespace-pre-wrap">
              {resumeText.slice(0, 500)}
              {resumeText.length > 500 && "..."}
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            📝 {resumeText.split(/\s+/).filter((w) => w).length} words extracted
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
        relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer
        ${
          isDragging
            ? "border-emerald-500 bg-emerald-500/10"
            : "border-white/20 hover:border-emerald-500/50 hover:bg-white/5"
        }
        ${isParsing ? "pointer-events-none opacity-60" : ""}
      `}
    >
      <input
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleInputChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={isParsing}
      />

      <div className="flex flex-col items-center gap-4">
        {isParsing ? (
          <>
            <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-400">Parsing PDF...</p>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center border border-white/10">
              <span className="text-3xl">📤</span>
            </div>
            <div>
              <p className="text-lg font-semibold text-white">
                {isDragging
                  ? "Drop it like it's hot 🔥"
                  : "Drop your resume here"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                or click to browse your files
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
              <span>📎</span>
              <span>PDF only • Max 10MB</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

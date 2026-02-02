/**
 * Zustand Store for Resume Analyzer State
 */

import { create } from "zustand";
import { AnalysisResult } from "@/lib/scoring";

export type AnalyzerStatus =
  | "idle"
  | "loading-model"
  | "parsing"
  | "analyzing"
  | "complete"
  | "error";

interface AnalyzerState {
  // Resume data
  resumeFile: File | null;
  resumeText: string;
  resumeFileName: string;

  // Job description
  jobDescription: string;

  // Analysis state
  status: AnalyzerStatus;
  progress: number;
  progressMessage: string;
  error: string | null;

  // Results
  analysisResult: AnalysisResult | null;

  // Actions
  setResumeFile: (file: File | null) => void;
  setResumeText: (text: string) => void;
  setResumeFileName: (name: string) => void;
  setJobDescription: (jd: string) => void;
  setStatus: (status: AnalyzerStatus) => void;
  setProgress: (progress: number, message?: string) => void;
  setError: (error: string | null) => void;
  setAnalysisResult: (result: AnalysisResult | null) => void;
  reset: () => void;
  resetAnalysis: () => void;
}

const initialState = {
  resumeFile: null,
  resumeText: "",
  resumeFileName: "",
  jobDescription: "",
  status: "idle" as AnalyzerStatus,
  progress: 0,
  progressMessage: "",
  error: null,
  analysisResult: null,
};

export const useAnalyzerStore = create<AnalyzerState>((set) => ({
  ...initialState,

  setResumeFile: (file) => set({ resumeFile: file }),

  setResumeText: (text) => set({ resumeText: text }),

  setResumeFileName: (name) => set({ resumeFileName: name }),

  setJobDescription: (jd) => set({ jobDescription: jd }),

  setStatus: (status) => set({ status }),

  setProgress: (progress, message) =>
    set((state) => ({
      progress,
      progressMessage: message ?? state.progressMessage,
    })),

  setError: (error) => set({ error, status: error ? "error" : "idle" }),

  setAnalysisResult: (result) => set({ analysisResult: result }),

  reset: () => set(initialState),

  resetAnalysis: () =>
    set({
      status: "idle",
      progress: 0,
      progressMessage: "",
      error: null,
      analysisResult: null,
    }),
}));

/**
 * Selector hooks for specific state slices
 */
export const useResumeData = () =>
  useAnalyzerStore((state) => ({
    file: state.resumeFile,
    text: state.resumeText,
    fileName: state.resumeFileName,
  }));

export const useJobDescription = () =>
  useAnalyzerStore((state) => state.jobDescription);

export const useAnalysisStatus = () =>
  useAnalyzerStore((state) => ({
    status: state.status,
    progress: state.progress,
    progressMessage: state.progressMessage,
    error: state.error,
  }));

export const useAnalysisResult = () =>
  useAnalyzerStore((state) => state.analysisResult);

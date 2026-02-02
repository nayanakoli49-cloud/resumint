/**
 * PDF Parser Utility
 * Uses PDF.js to extract text from PDF files
 * Client-side only - dynamically imports PDF.js to avoid SSR issues
 */

export interface PDFParseResult {
  text: string;
  pageCount: number;
  metadata?: {
    title?: string;
    author?: string;
    subject?: string;
    creator?: string;
  };
}

// Cache for PDF.js library
let pdfjsLib: typeof import("pdfjs-dist") | null = null;

/**
 * Dynamically load PDF.js (client-side only)
 */
async function getPdfJs() {
  if (pdfjsLib) {
    return pdfjsLib;
  }

  pdfjsLib = await import("pdfjs-dist");

  // For pdfjs-dist v5+, use the bundled worker or disable it
  // Using workerSrc with unpkg which has better CORS support
  if (typeof window !== "undefined") {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
  }

  return pdfjsLib;
}

/**
 * Parse a PDF file and extract text content
 */
export async function parsePDF(file: File): Promise<PDFParseResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (event) => {
      try {
        const arrayBuffer = event.target?.result as ArrayBuffer;
        const result = await extractTextFromPDF(arrayBuffer);
        resolve(result);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("Failed to read PDF file"));
    };

    reader.readAsArrayBuffer(file);
  });
}

/**
 * Extract text from PDF ArrayBuffer
 */
async function extractTextFromPDF(
  arrayBuffer: ArrayBuffer,
): Promise<PDFParseResult> {
  const pdfjs = await getPdfJs();

  // Use Uint8Array for better compatibility with pdfjs-dist v5
  const uint8Array = new Uint8Array(arrayBuffer);

  const loadingTask = pdfjs.getDocument({
    data: uint8Array,
    useWorkerFetch: false,
    isEvalSupported: false,
    useSystemFonts: true,
  });
  const pdf = await loadingTask.promise;

  const pageCount = pdf.numPages;
  const textContent: string[] = [];

  // Extract text from each page
  for (let pageNum = 1; pageNum <= pageCount; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    // Combine text items with proper spacing
    let pageText = "";
    let lastY: number | null = null;

    for (const item of content.items) {
      if ("str" in item) {
        const textItem = item as { str: string; transform: number[] };

        // Check if we need to add a newline (different Y position)
        const currentY = textItem.transform[5];
        if (lastY !== null && Math.abs(currentY - lastY) > 5) {
          pageText += "\n";
        } else if (
          pageText.length > 0 &&
          !pageText.endsWith(" ") &&
          !pageText.endsWith("\n")
        ) {
          pageText += " ";
        }

        pageText += textItem.str;
        lastY = currentY;
      }
    }

    textContent.push(pageText.trim());
  }

  // Try to get metadata
  let metadata: PDFParseResult["metadata"];
  try {
    const metadataObj = await pdf.getMetadata();
    if (metadataObj.info) {
      const info = metadataObj.info as Record<string, unknown>;
      metadata = {
        title: info.Title as string | undefined,
        author: info.Author as string | undefined,
        subject: info.Subject as string | undefined,
        creator: info.Creator as string | undefined,
      };
    }
  } catch {
    // Metadata extraction failed, continue without it
  }

  return {
    text: textContent.join("\n\n"),
    pageCount,
    metadata,
  };
}

/**
 * Validate that a file is a PDF
 */
export function isPDFFile(file: File): boolean {
  return (
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
  );
}

/**
 * Get file size in human-readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

/**
 * Maximum allowed file size (10MB)
 */
export const MAX_FILE_SIZE = 10 * 1024 * 1024;

/**
 * Validate PDF file
 */
export function validatePDFFile(file: File): {
  valid: boolean;
  error?: string;
} {
  if (!isPDFFile(file)) {
    return { valid: false, error: "Please upload a PDF file" };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: "File size must be less than 10MB" };
  }

  if (file.size === 0) {
    return { valid: false, error: "File appears to be empty" };
  }

  return { valid: true };
}

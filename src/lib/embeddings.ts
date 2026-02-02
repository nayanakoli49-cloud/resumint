/**
 * TensorFlow.js Embeddings Module
 * Uses Universal Sentence Encoder for generating text embeddings
 * Client-side only - dynamically imports TensorFlow.js to avoid SSR issues
 */

// Type definitions for dynamic imports
type TensorFlowType = typeof import("@tensorflow/tfjs");
type USEType = typeof import("@tensorflow-models/universal-sentence-encoder");
type USEModel = Awaited<ReturnType<USEType["load"]>>;

let tf: TensorFlowType | null = null;
let model: USEModel | null = null;
let modelLoadingPromise: Promise<USEModel> | null = null;

/**
 * Dynamically load TensorFlow.js and USE (client-side only)
 */
async function loadTensorFlow() {
  if (!tf) {
    // Import TensorFlow.js core first
    tf = await import("@tensorflow/tfjs");

    // Just use ready() without manually setting backend - let TF.js pick the best one
    await tf.ready();
    console.log("TensorFlow.js loaded with backend:", tf.getBackend());
  }
  return tf;
}

/**
 * Load the Universal Sentence Encoder model
 * Uses singleton pattern to avoid loading multiple times
 */
export async function loadModel(): Promise<USEModel> {
  if (model) {
    return model;
  }

  if (modelLoadingPromise) {
    return modelLoadingPromise;
  }

  modelLoadingPromise = (async () => {
    try {
      // First load TensorFlow.js
      await loadTensorFlow();
      console.log("TensorFlow.js ready, loading USE model...");

      // Then load USE
      const use = await import("@tensorflow-models/universal-sentence-encoder");
      const loadedModel = await use.load();
      model = loadedModel;
      console.log("Universal Sentence Encoder model loaded successfully");
      return loadedModel;
    } catch (error) {
      console.error("Failed to load model:", error);
      modelLoadingPromise = null; // Reset so we can retry
      throw error;
    }
  })();

  return modelLoadingPromise;
}

/**
 * Check if the model is loaded
 */
export function isModelLoaded(): boolean {
  return model !== null;
}

/**
 * Generate embeddings for a single text or array of texts
 * Returns 512-dimensional vectors
 */
export async function generateEmbeddings(
  texts: string | string[],
): Promise<number[][]> {
  const encoder = await loadModel();
  const inputTexts = Array.isArray(texts) ? texts : [texts];

  // Generate embeddings using the model
  const embeddings = await encoder.embed(inputTexts);
  const embeddingArray = await embeddings.array();

  // Clean up tensor to prevent memory leaks
  embeddings.dispose();

  return embeddingArray;
}

/**
 * Calculate cosine similarity between two vectors
 * Returns value between -1 and 1 (1 = identical, 0 = orthogonal, -1 = opposite)
 */
export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  if (vecA.length !== vecB.length) {
    throw new Error("Vectors must have the same dimensions");
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  const magnitude = Math.sqrt(normA) * Math.sqrt(normB);

  if (magnitude === 0) {
    return 0;
  }

  return dotProduct / magnitude;
}

/**
 * Calculate semantic similarity between two texts
 * Returns normalized score between 0 and 100
 */
export async function calculateSemanticSimilarity(
  text1: string,
  text2: string,
): Promise<number> {
  const embeddings = await generateEmbeddings([text1, text2]);
  const similarity = cosineSimilarity(embeddings[0], embeddings[1]);

  // Convert from [-1, 1] to [0, 100] scale
  // Most similar texts have positive cosine similarity
  return Math.max(0, Math.min(100, (similarity + 1) * 50));
}

/**
 * Find similar skills by comparing embeddings
 * Returns skills with similarity above threshold
 */
export async function findSimilarSkills(
  resumeSkills: string[],
  jdSkills: string[],
  threshold: number = 0.7,
): Promise<{ skill: string; matchedWith: string; similarity: number }[]> {
  if (resumeSkills.length === 0 || jdSkills.length === 0) {
    return [];
  }

  const allSkills = [...resumeSkills, ...jdSkills];
  const embeddings = await generateEmbeddings(allSkills);

  const resumeEmbeddings = embeddings.slice(0, resumeSkills.length);
  const jdEmbeddings = embeddings.slice(resumeSkills.length);

  const matches: { skill: string; matchedWith: string; similarity: number }[] =
    [];

  for (let i = 0; i < resumeSkills.length; i++) {
    for (let j = 0; j < jdSkills.length; j++) {
      const similarity = cosineSimilarity(resumeEmbeddings[i], jdEmbeddings[j]);

      if (similarity >= threshold) {
        matches.push({
          skill: resumeSkills[i],
          matchedWith: jdSkills[j],
          similarity: similarity,
        });
      }
    }
  }

  return matches.sort((a, b) => b.similarity - a.similarity);
}

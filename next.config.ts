import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpile TensorFlow.js packages for client-side bundling
  transpilePackages: [
    "@tensorflow/tfjs",
    "@tensorflow-models/universal-sentence-encoder",
  ],

  // Experimental settings for better client-side handling
  experimental: {
    optimizePackageImports: ["@tensorflow/tfjs"],
  },

  // Output standalone for optimized Vercel deployment
  output: "standalone",
};

export default nextConfig;

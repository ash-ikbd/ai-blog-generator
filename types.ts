import type { GroundingChunk } from "@google/genai";

export interface FormData {
  topic: string;
  keywords: string;
  wordCount: string;
  contentType: string;
  tone: string;
  generateImage: boolean;
  imagePrompt: string;
}

export interface GeneratedContent {
  title: string;
  blogPost: string;
  keywords: string;
  metaDescription: string;
  imageAltText: string;
  image: string | null;
  sources: GroundingChunk[];
}
import { GoogleGenAI } from "@google/genai";
import type { FormData } from '../types';
import type { GroundingChunk } from "@google/genai";


if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const buildTextPrompt = (formData: FormData): string => {
  return `
You are an expert blog writer and SEO specialist. Your writing is indistinguishable from top-tier human writers. It is natural, engaging, and avoids AI-like patterns.

Generate a blog post based on the following specifications:

**Topic:** ${formData.topic}
**Primary Keywords to focus on:** ${formData.keywords}
**Content Type:** ${formData.contentType}
**Approximate Word Count:** ${formData.wordCount}
**Tone of Voice:** ${formData.tone}

**Instructions:**
1.  Create a compelling, SEO-optimized title for the blog post.
2.  Write a comprehensive, engaging, and SEO-optimized blog post on the topic. **The blog post markdown should start with the first paragraph; do not repeat the title.**
3.  The content MUST be factual and up-to-date. Use your search capabilities to ensure accuracy.
4.  Structure the post with a clear introduction, body with H2 and H3 subheadings, and a conclusion.
5.  Naturally incorporate the primary keywords throughout the text.
6.  The writing style must perfectly match the specified tone.
7.  Use varied sentence structures and paragraph lengths for a more human feel.
8.  Format the entire blog post output in Markdown.

**Additional Output (MANDATORY):**
- Use "---" as a separator between each required output item.
- The output order MUST be:
1.  Blog Title
2.  Blog Post (in Markdown, without the title)
3.  SEO Keywords (comma-separated list based on the content)
4.  Meta Description (concise, SEO-optimized, 150-160 characters)
5.  Image Alt Text (descriptive, SEO-optimized for a header image)

Do not include any introductory phrases like "Here is the blog post you requested." Begin directly with the requested content in the specified order.
  `;
};

export const generateBlogContent = async (formData: FormData): Promise<{ title: string; blogPost: string; keywords: string; metaDescription: string; imageAltText: string; sources: GroundingChunk[] }> => {
  // Step 1: Generate initial AI content with fact-checking
  const generationPrompt = buildTextPrompt(formData);
  
  const generationResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: generationPrompt,
    config: {
      tools: [{googleSearch: {}}],
    },
  });

  const rawText = generationResponse.text;
  const parts = rawText.split('---').map(p => p.trim());
  
  const initialTitle = parts[0] || 'Error: Could not generate title.';
  const initialBlogPost = parts[1] || 'Error: Could not generate blog post.';
  const keywords = parts[2] || formData.keywords; // Fallback to user keywords
  const metaDescription = parts[3] || 'Error: Could not generate meta description.';
  const imageAltText = parts[4] || 'Error: Could not generate image alt text.';

  const sources = generationResponse.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  // Step 2: Humanize the generated blog post
  const humanizePrompt = `
You are an expert copy editor specializing in making AI-generated text sound completely human. Your task is to rewrite the following blog post to be undetectable by AI content detectors.

**Key Humanization Techniques to Apply:**
- **Vary Sentence Structure:** Mix short, punchy sentences with longer, more complex ones. Break up monotonous sentence patterns.
- **Inject Personality:** Add a natural, conversational flow. Use rhetorical questions, mild colloquialisms, and a more personal tone that matches a "${formData.tone}" voice.
- **Improve Flow and Transitions:** Ensure smooth transitions between paragraphs. Replace generic AI connectors (e.g., "In conclusion," "Furthermore," "Moreover") with more organic phrasing.
- **Introduce Burstiness and Perplexity:** Create variation in sentence length and complexity (burstiness). The text should be less predictable (increase perplexity).
- **Eliminate AI Hallmarks:** Remove overly formal language, repetitive phrases, and generic statements often found in AI writing. Make it sound like it was written by a human expert with real-world experience.

**Original AI-generated text to humanize:**
---
${initialBlogPost}
---

**Your Task:**
Rewrite the text above. Do NOT add any new sections, change the core meaning, or alter the facts. Your sole focus is on rewriting the existing text to make it sound 100% human-written. Output ONLY the rewritten blog post content in Markdown, without any introductory phrases like "Here is the humanized version:".
  `;

  const humanizeResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: humanizePrompt,
  });

  const humanizedBlogPost = humanizeResponse.text.trim();

  return { 
    title: initialTitle, 
    blogPost: humanizedBlogPost || initialBlogPost, // Fallback to initial if humanization fails
    keywords,
    metaDescription, 
    imageAltText, 
    sources 
  };
};

export const generateHeaderImage = async (prompt: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    return null;
  } catch (error) {
    console.error("Image generation failed:", error);
    return null; 
  }
};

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
**Primary Keywords:** ${formData.keywords}
**Content Type:** ${formData.contentType}
**Approximate Word Count:** ${formData.wordCount}
**Tone of Voice:** ${formData.tone}

**Instructions:**
1. Write a comprehensive, engaging, and SEO-optimized blog post on the topic.
2. The content MUST be factual and up-to-date. Use your search capabilities to ensure accuracy.
3. Structure the post with a clear introduction, body with H2 and H3 subheadings, and a conclusion.
4. Naturally incorporate the primary keywords throughout the text.
5. The writing style must perfectly match the specified tone.
6. Use varied sentence structures and paragraph lengths for a more human feel.
7. Format the entire blog post output in Markdown.

**Additional Output (MANDATORY):**
- After the blog post, include a "---" separator.
- Then provide a concise, SEO-optimized meta description (150-160 characters).
- After another "---" separator, provide a descriptive, SEO-optimized alt text for a header image related to the topic.

Do not include any introductory phrases like "Here is the blog post you requested." Begin directly with the Markdown content.
  `;
};


export const generateBlogContent = async (formData: FormData): Promise<{ blogPost: string; metaDescription: string; imageAltText: string; sources: GroundingChunk[] }> => {
  const prompt = buildTextPrompt(formData);
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      tools: [{googleSearch: {}}],
    },
  });

  const rawText = response.text;
  const parts = rawText.split('---').map(p => p.trim());
  
  const blogPost = parts[0] || 'Error: Could not generate blog post.';
  const metaDescription = parts[1] || 'Error: Could not generate meta description.';
  const imageAltText = parts[2] || 'Error: Could not generate image alt text.';

  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  return { blogPost, metaDescription, imageAltText, sources };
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

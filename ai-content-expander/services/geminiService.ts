import { GoogleGenAI } from "@google/genai";
import { ExpansionConfig } from "../types";

const getGeminiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }
  return new GoogleGenAI({ apiKey });
};

export const streamExpandedContent = async (
  input: string,
  config: ExpansionConfig,
  onChunk: (text: string) => void
): Promise<string> => {
  const ai = getGeminiClient();
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    You are an expert content strategist and ghostwriter. 
    Your goal is to take rough outlines, bullet points, or draft notes and expand them into high-quality, publish-ready content.
    
    Adhere strictly to the following rules:
    1. Maintain the user's original intent and key information. Do not hallucinate facts not present or implied in the source.
    2. Adapt the structure, vocabulary, and formatting to the specific Target Platform.
    3. Match the requested Tone and Length.
    4. Use markdown formatting (bolding, lists, headers) appropriate for the platform to improve readability.
    
    Target Platform: ${config.platform}
    Target Audience: ${config.audience}
    Desired Tone: ${config.tone}
    Desired Length: ${config.length}
  `;

  const prompt = `Please expand the following outline into a finished piece of content:\n\n${input}`;

  let fullText = "";

  try {
    const responseStream = await ai.models.generateContentStream({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7, 
        // Higher temperature for creativity in writing, but controlled by system instruction
      }
    });

    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) {
        fullText += text;
        onChunk(fullText);
      }
    }

    return fullText;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
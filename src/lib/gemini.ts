import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function generateAppStructure(prompt: string) {
  const systemPrompt = `
    You are a professional Flutter and React Native expert.
    Given a user's prompt for an app, generate a structured JSON representing the app's architecture.
    The JSON should include:
    - name: App name
    - techStack: Best tech stack for this (flutter or react-native)
    - pages: Array of page objects { name, description, features }
    - colorPalette: { primary, secondary, accent }
    - complexity: low, medium, or high
    
    User prompt: ${prompt}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: systemPrompt,
    });

    const text = response.text || '';
    
    // Attempt to extract JSON from the markdown response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return { error: "Failed to parse AI response" };
  } catch (e) {
    console.error("Gemini Error:", e);
    return { error: "Invalid AI response structure" };
  }
}

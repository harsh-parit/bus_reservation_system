import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

// Initialize blindly. We will handle errors in the component if key is missing.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getDestinationGuide = async (city: string): Promise<string> => {
  if (!ai) {
    return `Enjoy your trip to ${city}! (AI Guide unavailable - API Key missing)`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Give me 3 short, exciting, bullet-pointed travel tips for someone visiting ${city}, India. Keep it under 50 words total. Add emojis.`,
    });
    return response.text || `Enjoy the beautiful city of ${city}!`;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Ready to explore ${city}? It's going to be a great journey!`;
  }
};
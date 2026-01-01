
import { GoogleGenAI, Type } from "@google/genai";

// Fixed: Correctly following @google/genai guidelines by using process.env.API_KEY directly
// and creating a new GoogleGenAI instance for each request to ensure the latest API key is used.
export const getRoutineSuggestions = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are PlanPanda, a productivity assistant. Based on this request: "${prompt}", suggest a morning, afternoon, and evening routine. Return valid JSON only.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            morning: { type: Type.ARRAY, items: { type: Type.STRING } },
            afternoon: { type: Type.ARRAY, items: { type: Type.STRING } },
            evening: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["morning", "afternoon", "evening"]
        },
      },
    });
    // response.text is a getter, used as a property here.
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const getMotivationMessage = async (stats: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a cute panda assistant. User stats: ${stats}. Give a short, adorable motivational message (max 20 words) with emojis.`,
    });
    // response.text is a getter, used as a property here.
    return response.text;
  } catch (error) {
    return "Keep going, little panda! You're doing great! 🐼✨";
  }
};

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeFieldInsights(insights: string[]) {
  if (!process.env.GEMINI_API_KEY) {
    return "AI Analysis is currently unavailable. Please configure your GEMINI_API_KEY.";
  }

  const prompt = `
    You are an expert FMCG analyst specializing in the Indian market.
    Analyze the following field insights collected from the market and provide a concise summary of:
    1. Key market trends
    2. Competitive threats
    3. Opportunities

    Please format the response in a clear, professional manner using markdown.
    Focus on actionable intelligence.

    Insights:
    ${insights.join("\n- ")}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to generate AI analysis.";
  }
}

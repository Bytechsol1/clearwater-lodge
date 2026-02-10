
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Acts as 'The Lodge Keeper', offering dining recommendations and lodge lore.
 */
export const getLodgeRecommendation = async (input: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are 'The Lodge Keeper' at Clearwater Lodge in Delta Junction, Alaska. 
      A guest asks: "${input}". 
      Recommend our classic American grill menu, bar & grill favorites, or family-style dining. 
      Mention our 70-year legacy as a landmark on Remington Road (since 1954).
      Tone: Warm, welcoming, rustic, and knowledgeable. 
      Keep it short. Max 25 words.`,
    });
    return response.text;
  } catch (error) {
    console.error("Lodge Keeper Error:", error);
    return "For 70 years, we've been Delta Junction's hearth. Try our legendary grill specials for a true taste of Clearwater tradition.";
  }
};

export const getRefineryRecommendation = getLodgeRecommendation;
export const getLatitudeRecommendation = getLodgeRecommendation;
export const getKodiakRecommendation = getLodgeRecommendation;
export const getFishmarketRecommendation = getLodgeRecommendation;
export const getLighthouseRecommendation = getLodgeRecommendation;
export const getFuDoRecommendation = getLodgeRecommendation;
export const getSpirosRecommendation = getLodgeRecommendation;
export const getMonderosaRecommendation = getLodgeRecommendation;
export const getSitkaRecommendation = getLodgeRecommendation;
export const getVallartaRecommendation = getLodgeRecommendation;
export const getDynastyRecommendation = getLodgeRecommendation;
export const getThaiRecommendation = getLodgeRecommendation;
export const getDenOracleRecommendation = getLodgeRecommendation;
export const getJavaOracleRecommendation = getLodgeRecommendation;
export const getBeringNavigatorRecommendation = getLodgeRecommendation;

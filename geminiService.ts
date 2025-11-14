
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getCarePlanSuggestion = async (patientDescription: string): Promise<string> => {
  try {
    const prompt = `
      As a professional and empathetic nursing care consultant, your task is to analyze the following patient description and suggest a suitable home nursing care plan.

      Patient Description: "${patientDescription}"

      Based on this, please provide:
      1.  A "Suggested Service Package": Recommend one of the following services: Elderly Care, Accompany & Transport, or Digital Literacy Support.
      2.  A "Personalized Care Focus" section: Outline 3-5 key areas of care that the nurse should focus on, presented as a bulleted list.
      3.  A "Recommended Frequency" of visits (e.g., Daily, 3 times a week, etc.).
      4.  A brief, reassuring closing statement.

      Format your response clearly with headings for each section. Do not include any warnings or disclaimers about not being a real doctor.
    `;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching care plan suggestion:", error);
    return "We're sorry, but we couldn't generate a suggestion at this time. Please check your connection or try again later.";
  }
};

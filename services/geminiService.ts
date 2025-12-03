import { GoogleGenAI } from "@google/genai";
import { User, Job } from '../types';

// Check for API key safely
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateJobDescription = async (roughDraft: string): Promise<Partial<Job> | null> => {
  if (!apiKey) {
    console.warn("API Key missing, returning mock data");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert HR recruiter for AI engineering roles. 
      Convert the following rough request into a structured professional job posting JSON.
      
      Rough Request: "${roughDraft}"
      
      Return JSON format with keys: title, description (max 30 words summary), skillsRequired (array of strings), budget (estimate range).
      `,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text) as Partial<Job>;
    }
    return null;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const analyzeProfileMatch = async (user: User, jobDescription: string): Promise<string> => {
  if (!apiKey) return "AI matching unavailable (No API Key)";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the fit between this engineer and the job.
      
      Engineer: ${JSON.stringify(user)}
      Job: ${jobDescription}
      
      Provide a 1-sentence assessment of why they are a good match or what is missing. Start with "Match Analysis:".`,
    });
    return response.text || "Could not analyze.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error analyzing match.";
  }
};

export const generateCreativeIdea = async (): Promise<{title: string, description: string} | null> => {
     if (!apiKey) return null;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: 'Generate a creative, futuristic AI project idea that an engineer might build to showcase on a portfolio. Return JSON with "title" and "description".',
             config: {
                responseMimeType: "application/json",
            }
        });
        const text = response.text;
        if(text) return JSON.parse(text);
        return null;
    } catch (e) {
        return null;
    }
}
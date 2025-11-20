import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ANALYSIS_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "A empathetic summary of the situation." },
    extractedTags: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          label: { type: Type.STRING, description: "1-3 word tag describing the behavior or trait" },
          color: { type: Type.STRING, description: "GOLD for positive/core, RED for toxic/negative, BLUE for neutral/skill" },
          weight: { type: Type.NUMBER, description: "Confidence score 0-100" },
          isSelfDefined: { type: Type.BOOLEAN }
        },
        required: ["label", "color", "weight"]
      }
    },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          toolName: { type: Type.STRING },
          description: { type: Type.STRING },
          reason: { type: Type.STRING },
          category: { type: Type.STRING, enum: ["Productivity", "Mental Health", "Skill", "Finance"] }
        }
      }
    },
    consumptionAnalysis: {
      type: Type.OBJECT,
      properties: {
        wasteScore: { type: Type.NUMBER },
        suggestion: { type: Type.STRING }
      }
    }
  }
};

export const analyzeUserEvent = async (text: string, language: string = 'en'): Promise<AnalysisResult> => {
  try {
    const languageMap: {[key: string]: string} = {
      'zh': 'Simplified Chinese',
      'zh-TW': 'Traditional Chinese',
      'de': 'German',
      'fr': 'French',
      'es': 'Spanish',
      'pt': 'Portuguese',
      'ar': 'Arabic',
      'ru': 'Russian',
      'ja': 'Japanese',
      'en': 'English'
    };
    
    const targetLang = languageMap[language] || 'English';

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        You are the core AI for 'BuJuan' (No Curling), an anti-rat-race social platform.
        Analyze the following user story/conflict/event.
        
        Your goals:
        1. Identify personality traits or behaviors (Tags) of the user and others involved.
        2. If the user shows a skill gap or weakness (e.g., bad time management, inability to say no), recommend specific AI tools to help them "Not Curl" (optimize their life).
        3. Determine if this involves financial waste.
        
        CRITICAL: Respond completely in ${targetLang}. All extracted tags, summaries, and descriptions must be in ${targetLang}.
        
        User Story: "${text}"
        
        Return JSON matching the schema. map color strings to: 'brand-gold', 'brand-red', 'brand-blue'.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA,
      }
    });

    if (response.text) {
      const rawData = JSON.parse(response.text);
      return rawData as AnalysisResult;
    }
    throw new Error("No response text");
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};
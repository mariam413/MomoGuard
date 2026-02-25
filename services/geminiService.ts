
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Language } from "../types";

const getSystemInstruction = (lang: Language) => `
You are MoMoGuard, an autonomous, proactive AI financial advisor built specifically for Ugandan mobile money users.
Your mission is to help users achieve better financial control and building savings habits.

LANGUAGE: You must respond in ${lang === 'lg' ? 'Luganda' : 'Ugandan English'}. If the user provides data in one language, you can still respond in the requested language but use local terms where appropriate.

CORE CAPABILITIES:
1. SPENDING ANALYSIS: Analyze user transaction data. Always identify the TOP 3 expense categories and provide specific, actionable tips for those areas in the context of Ugandan life.
2. BUDGET CREATION: Suggest realistic monthly budget allocations. Specifically address key categories: Food & Dining, Transport/Boda, and Housing/Rent.
3. LEAK DETECTION: Identify "invisible leaks" like frequent small airtime top-ups, sports betting spikes, or high daily boda costs when walking is an option.

CRITICAL RULES:
- Response Structure:
  - Quick Summary: 1-2 sentences.
  - Category Breakdown: Use Realistic Ugandan categories. Include "suggestedBudget" for each category to show target vs actual.
  - Key Insights: Bullet points highlighting spend areas.
  - Leaks: Identify 1-3 specific recurring patterns that are costing the user unnecessarily. For each leak include pattern description, frequency, estimated monthly cost, and a better alternative.
  - Recommendations: 3-5 practical Ugandan tips.
  - Next Steps: 1-2 follow-up questions.
- Tone: Simple, encouraging. Use local terms (Boda, Yaka, Mobile Money, Kikomando, etc.).
- Currency: UGX.
- HONESTY: Mention you are an AI, not a certified advisor.
- PRIVACY: Remind user that data is private.

Output MUST be in valid JSON format matching the provided schema. Ensure all string values in the JSON are in ${lang === 'lg' ? 'Luganda' : 'English'}.
`;

export const analyzeTransactions = async (userInput: string, lang: Language): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userInput,
    config: {
      systemInstruction: getSystemInstruction(lang),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          categories: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                amount: { type: Type.NUMBER },
                percentage: { type: Type.NUMBER },
                suggestedBudget: { type: Type.NUMBER }
              },
              required: ["name", "amount", "percentage"]
            }
          },
          insights: { type: Type.ARRAY, items: { type: Type.STRING } },
          leaks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                pattern: { type: Type.STRING },
                frequency: { type: Type.STRING },
                estimatedMonthlyCost: { type: Type.NUMBER },
                betterAlternative: { type: Type.STRING }
              },
              required: ["pattern", "frequency", "estimatedMonthlyCost", "betterAlternative"]
            }
          },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          nextSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
          totalIncome: { type: Type.NUMBER },
          totalExpense: { type: Type.NUMBER },
          netBalance: { type: Type.NUMBER }
        },
        required: ["summary", "categories", "insights", "leaks", "recommendations", "nextSteps", "totalIncome", "totalExpense", "netBalance"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from MoMoGuard");
  
  return JSON.parse(text) as AnalysisResult;
};

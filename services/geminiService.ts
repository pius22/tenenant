import { GoogleGenAI } from "@google/genai";
import { Payment, Tenant } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDashboardInsights = async (
  tenants: Tenant[],
  payments: Payment[]
): Promise<string> => {
  try {
    const prompt = `
      Act as a property management analyst. Analyze the following data and provide a brief, bulleted list of 3 key insights regarding financial health and occupancy.
      
      Data:
      Total Tenants: ${tenants.length}
      Tenants Overview: ${JSON.stringify(tenants.map(t => ({ status: t.status, unit: t.propertyId })))}
      Recent Payments: ${JSON.stringify(payments.slice(0, 5))}
      Total Revenue: ${payments.reduce((acc, p) => acc + p.amount, 0)}

      Keep it professional and concise.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No insights available.";
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Unable to generate AI insights at this time. Please check your API key.";
  }
};
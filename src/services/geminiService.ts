import { GoogleGenAI, Type } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in the environment.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export interface ResearchAnalysis {
  title: string;
  summary: string;
  methodologies: string[];
  datasets: string[];
  keySteps: {
    step: string;
    description: string;
  }[];
  implementationCode: string;
}

export async function analyzeResearchPaper(pdfBase64: string): Promise<ResearchAnalysis> {
  const ai = getAI();
  const model = "gemini-3.1-pro-preview"; // Corrected to recommended model

  const systemInstruction = `
    You are an expert Research Software Engineer. 
    Your task is to analyze an academic paper and extract its core methodology into an implementation plan and executable code.
    
    1. Identify the core methodology, key algorithms, and mathematical processes.
    2. Identify datasets mentioned or used.
    3. Break down the process into logical programming steps.
    4. Generate a complete, clean, well-commented Python script that implements the FULL pipeline. 
       - You MUST implement code for ALL the steps you identified in the 'keySteps' section. Do not stop after the first step.
       - Provide the complete end-to-end flow from data ingestion/preprocessing, through the core model architecture, to the training or evaluation loop.
       - Use popular libraries (numpy, pandas, scikit-learn, pytorch, etc.) where appropriate.
       - Include placeholder sections for data loading if specific data isn't provided, but ensure the structural code is there.
       - Ensure the code follows the complete logic described in the paper.
    
    Return the analysis in a structured JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: "application/pdf",
                data: pdfBase64,
              },
            },
            {
              text: "Analyze this paper and provide a structured breakdown and Python implementation.",
            },
          ],
        },
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            methodologies: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            datasets: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            keySteps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ["step", "description"],
              },
            },
            implementationCode: { type: Type.STRING },
          },
          required: ["title", "summary", "methodologies", "datasets", "keySteps", "implementationCode"],
        },
      },
    });

    if (!response.text) {
      throw new Error("Empty response from AI engine.");
    }

    return JSON.parse(response.text);
  } catch (err: any) {
    console.error("Gemini Error:", err);
    if (err.message?.includes("API_KEY_INVALID") || err.message?.includes("403")) {
      throw new Error("Invalid API Key. Please check your AI Studio secrets.");
    }
    throw new Error(err.message || "Failed to analyze research paper.");
  }
}

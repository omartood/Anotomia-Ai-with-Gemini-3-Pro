import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnatomyDetails } from '../types';

const apiKey = process.env.API_KEY;

// Initialize only if API key exists to prevent runtime crashes on immediate load if missing
// However, the app will handle the missing key state in the UI.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const anatomySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    scientificName: {
      type: Type.STRING,
      description: "The Latin or medical scientific name of the body part.",
    },
    description: {
      type: Type.STRING,
      description: "A professional, comprehensive description of the anatomy.",
    },
    primaryFunction: {
      type: Type.STRING,
      description: "The main physiological role of this part.",
    },
    location: {
      type: Type.STRING,
      description: "Precise anatomical location within the body.",
    },
    commonConditions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3-5 common diseases or injuries associated with this part.",
    },
    interestingFact: {
      type: Type.STRING,
      description: "A fascinating, lesser-known medical fact about this part.",
    },
    relatedSystems: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Other body systems this part interacts with intimately.",
    },
  },
  required: ["scientificName", "description", "primaryFunction", "location", "commonConditions", "interestingFact", "relatedSystems"],
};

export const fetchBodyPartDetails = async (partName: string): Promise<AnatomyDetails | null> => {
  if (!ai) {
    console.error("API Key is missing");
    return null;
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Provide a professional medical explanation for the human body part: ${partName}. Maintain an educational tone suitable for medical students or health enthusiasts.`;

    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: anatomySchema,
        systemInstruction: "You are a world-class anatomist and medical educator. Provide accurate, concise, and professional medical descriptions.",
      },
    });

    const responseText = result.text;
    if (!responseText) throw new Error("No response from AI");

    return JSON.parse(responseText) as AnatomyDetails;
  } catch (error) {
    console.error("Error fetching anatomy details:", error);
    throw error;
  }
};

export const fetchBodyPartImage = async (partName: string): Promise<string | null> => {
  if (!ai) return null;

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `A professional, clean, high-quality medical anatomical illustration of the human ${partName}, isolated on a white background. The style should be realistic, educational, and scientifically accurate, similar to a medical textbook.`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '4:3',
      },
    });

    const base64ImageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    if (base64ImageBytes) {
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    // Don't throw, just return null so the app can still show text details
    return null;
  }
};

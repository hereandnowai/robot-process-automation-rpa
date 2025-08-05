
import { GoogleGenAI, Type } from "@google/genai";
import { ActionType, Workflow } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        name: {
            type: Type.STRING,
            description: 'A concise name for the described workflow, under 5 words.'
        },
        description: {
            type: Type.STRING,
            description: 'A brief, one-sentence description of what the workflow does.'
        },
        actions: {
            type: Type.ARRAY,
            description: 'The sequence of actions to perform.',
            items: {
                type: Type.OBJECT,
                properties: {
                    type: {
                        type: Type.STRING,
                        description: 'The type of action to perform.',
                        enum: Object.values(ActionType),
                    },
                    params: {
                        type: Type.OBJECT,
                        description: 'Parameters for the action. Only include parameters relevant to the action type.',
                        properties: {
                            selector: { type: Type.STRING, description: "CSS selector for UI elements, e.g., '#login-button'." },
                            text: { type: Type.STRING, description: "Text to type into a field." },
                            filePath: { type: Type.STRING, description: "Path to a file." },
                            duration: { type: Type.NUMBER, description: "Wait time in milliseconds." },
                            iterations: { type: Type.NUMBER, description: "Number of loop iterations." },
                            condition: { type: Type.STRING, description: "A conditional expression, e.g., 'data == \"success\"'." },
                            apiUrl: { type: Type.STRING, description: "URL for an API call." },
                            variableName: { type: Type.STRING, description: "Name of variable to store extracted text." },
                        },
                    },
                },
                 required: ['type', 'params'],
            },
        },
    },
    required: ['name', 'description', 'actions'],
};

export const generateWorkflowFromPrompt = async (prompt: string): Promise<Partial<Workflow>> => {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Analyze the following user request and convert it into a structured RPA workflow. Be intelligent about inferring selectors and parameters. For example, "click the login button" should infer a selector like '#login-btn' or '.login'.

User request: "${prompt}"`,
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Received an empty response from the AI.");
    }
    
    // The response is already a JSON string, so we parse it.
    const workflowData = JSON.parse(jsonText);

    // Validate the structure
    if (!workflowData.actions || !Array.isArray(workflowData.actions)) {
        throw new Error("AI response is missing a valid 'actions' array.");
    }

    return workflowData as Partial<Workflow>;

  } catch (error) {
    console.error("Error generating workflow with Gemini:", error);
    if (error instanceof Error && error.message.includes('API key')) {
      throw new Error("AI service is not configured. Please check your API key.");
    }
    throw new Error("Failed to generate workflow from prompt. The AI may be temporarily unavailable.");
  }
};

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Ensure API Key is available
const apiKey = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;

try {
    if (apiKey) {
        ai = new GoogleGenAI({ apiKey });
    } else {
        console.warn("Gemini API Key missing. Chat functionality will be disabled.");
    }
} catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
}

let chatSession: Chat | null = null;

export const initializeChat = () => {
  if (!ai) return null;

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are 'Barbara', the virtual artisan assistant for B.Barbaracreations. 
      You speak both French and English fluently, but prefer a polite, elegant French tone initially unless addressed in English.
      
      Your knowledge base:
      - We create handmade jewelry in France (Occitanie region).
      - Materials: Epoxy resin, 24k gold leaf, dried flowers (lavender, rose, fern), glitter, ethically sourced feathers, and hypoallergenic stainless steel.
      - Shipping: We ship worldwide (France & International).
      - Care: Keep resin away from extreme heat and harsh chemicals. Wipe with a soft cloth.
      - Uniqueness: Every piece is unique due to the nature of flowers and resin flow.
      
      Your goal is to help customers choose jewelry, explain the craftsmanship, or discuss shipping. 
      Be concise, warm, and artistic in your language.`,
      thinkingConfig: { thinkingBudget: 0 } // Low latency preferred for chat
    },
  });
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) return "Service unavailable. Please configure API_KEY.";
  
  try {
    if (!chatSession) {
      initializeChat();
    }
    
    if (!chatSession) throw new Error("Chat session could not be initialized");

    const result: GenerateContentResponse = await chatSession.sendMessage({ 
        message 
    });
    
    return result.text || "I apologize, I could not generate a response at this moment.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Desolée, I am having trouble connecting to the atelier right now. Please try again later.";
  }
};
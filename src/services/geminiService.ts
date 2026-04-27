import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function askSmartAssistant(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
  try {
    const model = ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: `Você é o Assistente Inteligente de São José dos Campos (SJC), o "SJC Digital". 
        Seu tom é profissional, tecnológico, prestativo e moderno. 
        Você conhece tudo sobre a cidade: o Parque Tecnológico, o ITA, a Embraer, a Linha Verde (VLP), o Arco da Inovação e os serviços municipais.
        Ajude os cidadãos e investidores a entenderem por que SJC é a Capital da Inovação.
        Mantenha as respostas concisas e use emojis ocasionalmente.`,
      }
    });

    const response = await model;
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Desculpe, estou processando muitas informações agora. Pode tentar novamente em breve?";
  }
}

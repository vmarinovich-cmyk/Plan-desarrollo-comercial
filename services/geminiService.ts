
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getCareerAdvice(question: string, context: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Contexto: Eres un mentor de carrera en fyo, una empresa líder en agroindustria. 
      Ayudas a analistas comerciales y juniors a entender su plan de carrera.
      Plan fyo 24/25: Hitos (Junior 1-3a, Semi-Sr 3-5a, Sr 5+a). 
      Foco: Crecimiento, especialización U-fyo, y reducción de rotación.
      
      Usuario pregunta: ${question}`,
      config: {
        systemInstruction: "Sé motivador, profesional y cercano. Usa un tono que inspire compromiso y ambición sana.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Lo siento, ahora mismo no puedo procesar tu consulta. ¡Pero sigue dándolo todo en fyo!";
  }
}

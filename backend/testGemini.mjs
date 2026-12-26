
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function testGemini() {
    try {
        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL,
            contents: "Reply with exactly: Twiggy Genie is connected to Gemini!"
        });

        console.log("Gemini Response:");
        console.log(response.text);

    } catch (error) {
        console.error("Gemini Error:", error.message);
    }
}

testGemini();

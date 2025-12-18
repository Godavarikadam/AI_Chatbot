import axios from "axios";
const API_KEY = "AIzaSyCe9tg05QaJet8BybIkZOPhLJLpMEnpJw8";

const HISTORY_LIMIT = 20;

export const geminiChat = async (req, res) => {
  try {
    const { message, history = [] } = req.body; 

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    
    const historyText = history
      .slice(-HISTORY_LIMIT)
      .map((m) => `${m.role}: ${m.text}`)
      .join("\n");

    const prompt = `
You are a helpful AI chatbot.
Answer clearly and politely.

Conversation so far:
${historyText}

User: ${message}
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      }
    );

    const reply = response.data.candidates[0].content.parts[0].text;

    res.status(200).json({ reply });
  } catch (error) {
    console.error("Gemini 2.5 Error:", error.message);
    res.status(500).json({
      message: "Gemini failed to respond",
      error: error.message,
    });
  }
};

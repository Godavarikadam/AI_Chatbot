
import api from "./axios"; 

export const createChat = (title) => api.post("/chat", { title });

export const getChats = () => api.get("/chat");

export const renameChat = (chatId, title) =>
  api.put(`/chat/${chatId}`, { title });

export const deleteChat = (chatId) =>
  api.delete(`/chat/${chatId}`);


// export const sendMessageToOllama = async (message) => {
//   const res = await api.post("/chat/ollama", { message });
//   return res.data.reply;
// };

export const sendMessageToGemini = async (message) => {
  try {
    const res = await fetch("http://localhost:5000/api/gemini/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }), // only message is required
    });

    const data = await res.json();
    return data.reply;
  } catch (err) {
    console.error("Error calling Gemini API:", err);
    return "Sorry, I couldn't respond.";
  }
};


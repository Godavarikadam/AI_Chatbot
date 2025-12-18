import Message from "../models/Message.js";
import Chat from "../models/Chat.js";

export const addMessage = async (req, res) => {
  try {
    const { chatId, sender, text } = req.body;

    if (!chatId || !sender || !text) {
      return res.status(400).json({ message: "All fields required" });
    }

    const message = await Message.create({
      chatId,
      sender,
      text,
    });

    // Update last message in chat
    await Chat.findByIdAndUpdate(chatId, {
      lastMessage: text,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const messages = await Message.find({
      chatId: req.params.chatId,
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// import { Groq } from 'groq-sdk';
// import dotenv from 'dotenv';

// // Initialize dotenv to use your .env variables
// dotenv.config();

// // Initialize Groq
// const groq = new Groq({ 
//     apiKey: process.env.GROQ_API_KEY 
// });

// // The AI logic
// const getAIResponse = async (userPrompt) => {
//   const chatCompletion = await groq.chat.completions.create({
//     messages: [
//       { role: "user", content: userPrompt }
//     ],
//     model: "llama-3.3-70b-versatile",
//   });
//   return chatCompletion.choices[0].message.content;
// };

// // Use "export" instead of "exports." for ES Modules
// export const sendMessage = async (req, res) => {
//   try {
//     const { text } = req.body;

//     const aiResponse = await getAIResponse(text);

//     res.status(200).json({ 
//         success: true, 
//         data: aiResponse 
//     });
//   } catch (error) {
//     res.status(500).json({ 
//         success: false, 
//         error: error.message 
//     });
//   }
// };
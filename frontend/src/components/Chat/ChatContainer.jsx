import { useEffect, useState } from "react";
import { getMessages, sendMessage } from "../../api/messageApi";
import ChatWindow from "./ChatWindow";
import ChatInput from "./ChatInput";
import { useAuth } from "../../context/AuthContext";

// import { sendMessageToOllama } from "../../api/chatApi";
import { sendMessageToGemini } from "../../api/chatApi";

const ChatContainer = ({ chat }) => {
  const { token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [isBotTyping, setIsBotTyping] = useState(false);

  const loadMessages = async () => {
    if (!chat) {
      setMessages([]);
      return;
    }

    try {
      const res = await getMessages(chat._id, token);
      setMessages(res.data);
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

//   const handleSend = async (text) => {
//   if (!chat) return;

//   try {
//     // 1️⃣ Save user message
//     await sendMessage(
//       { chatId: chat._id, sender: "user", text },
//       token
//     );

//     loadMessages();
//     setIsBotTyping(true);

//     // 2️⃣ Get Ollama reply
//     const botReply = await sendMessageToOllama(text);

//     // 3️⃣ Save bot message
//     await sendMessage(
//       { chatId: chat._id, sender: "bot", text: botReply },
//       token
//     );

//     loadMessages();
//     setIsBotTyping(false);
//   } catch (err) {
//     console.error("Error sending message:", err);
//     setIsBotTyping(false);
//   }
// };



// const handleSend = async (text) => {
//   if (!chat) return;

//   try {
//     // 1️⃣ Save user message
//     await sendMessage(
//       { chatId: chat._id, sender: "user", text },
//       token
//     );

//     setIsBotTyping(true);

//     // 2️⃣ Prepare history
//     const history = messages.map(m => ({
//       role: m.sender,
//       text: m.text
//     }));

//     // 3️⃣ Get Gemini reply
//     const botReply = await sendMessageToGemini(text, history);

//     // 4️⃣ Save bot reply
//     await sendMessage(
//       { chatId: chat._id, sender: "bot", text: botReply },
//       token
//     );

//     setIsBotTyping(false);
//     loadMessages();

//   } catch (err) {
//     console.error("Error sending message:", err);
//     setIsBotTyping(false);
//   }
// };


const handleSend = async (text) => {
  if (!chat) return;

  try {
    // 1️⃣ Immediately show user message in UI (optimistic update)
    const userMessage = { chatId: chat._id, sender: "user", text };
    setMessages(prev => [...prev, userMessage]);

    // 2️⃣ Save user message to DB
    await sendMessage(userMessage, token);

    // 3️⃣ Show bot typing indicator
    setIsBotTyping(true);

    // 4️⃣ Get bot reply from Gemini
    const botReply = await sendMessageToGemini(text);

    // 5️⃣ Immediately show bot reply in UI
    const botMessage = { chatId: chat._id, sender: "bot", text: botReply };
    setMessages(prev => [...prev, botMessage]);

    // 6️⃣ Save bot reply to DB
    await sendMessage(botMessage, token);

    // 7️⃣ Turn off typing indicator
    setIsBotTyping(false);

  } catch (err) {
    console.error("Error sending message:", err);
    setIsBotTyping(false);
  }
};
  useEffect(() => {
    loadMessages();
  }, [chat]);

  if (!chat) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        Select a chat to start
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#1B3C53]  h-full ">
      <div className="border-b text-[14px] px-4 py-2  bg-[#1B3C53] text-white">{chat.title}</div>

      <ChatWindow messages={messages} isBotTyping={isBotTyping} />
      <ChatInput onSend={handleSend} />
    </div>
  );
};

export default ChatContainer;

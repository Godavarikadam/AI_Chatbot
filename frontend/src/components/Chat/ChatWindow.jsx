import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

const ChatWindow = ({ messages, isBotTyping }) => {
  const chatEndRef = useRef(null);


  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
      {messages.map((msg) => (
        <MessageBubble key={msg._id} message={msg} />
      ))}

     
      {isBotTyping && (
        <div className="text-gray-400 italic">Bot is typing...</div>
      )}

    
      <div ref={chatEndRef} />
    </div>
  );
};

export default ChatWindow;

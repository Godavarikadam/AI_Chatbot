import { useState, useRef, useEffect } from "react";

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState("");
  const textAreaRef = useRef(null);

  // Automatically adjust height whenever text changes
  useEffect(() => {
    const textArea = textAreaRef.current;
    if (textArea) {
      // Reset height to shrink if text is deleted
      textArea.style.height = "auto";
      // Set height based on content, capped at a max-height (e.g., 200px)
      textArea.style.height = `${Math.min(textArea.scrollHeight, 200)}px`;
    }
  }, [text]);

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    // Send on Enter, but allow New Line on Shift+Enter
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t p-2 flex items-end gap-2 bg-white ">
      <textarea
        ref={textAreaRef}
        rows="1"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 text-[14px] rounded px-3 py-2 border bg-gray-200 resize-none overflow-y-auto focus:outline-none focus:ring-1 focus:ring-[#213448]"
        style={{ maxHeight: "200px" }} // Limits how tall it can get
      />
      <button
        onClick={handleSend}
        className="bg-[#456882] text-white px-4 py-2 text-[14px] rounded h-[40px] self-end"
      >
        Send
      </button>
    </div>
  );
};

export default ChatInput;
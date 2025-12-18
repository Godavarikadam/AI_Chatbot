// const MessageBubble = ({ message }) => {
//   const isUser = message.sender === "user";

//   return (
//   <div
//   className={`flex w-full mb-4 ${isUser ? "justify-end" : "justify-start"}`}
// >
//   <div
//     className={`max-w-[75%] py-2.5 px-4 rounded-2xl text-[14px] leading-relaxed break-words shadow-sm ${
//       isUser
//         ? "bg-[#234C6A] text-white rounded-br-none"
//         : "bg-gray-200 text-[#1F2937] rounded-bl-none border border-gray-100" 
//     }`}
//   >
//     {message.text}
//   </div>
// </div>
//   );
// };

// export default MessageBubble;



import { useState } from "react";

const MessageBubble = ({ message }) => {
  const isUser = message.sender === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <div className={`flex w-full mb-4 ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`relative max-w-[75%] py-2.5 px-4 rounded-2xl text-[14px] leading-relaxed break-words shadow-sm group ${
          isUser
            ? "bg-[#234C6A] text-white rounded-br-none"
            : "bg-gray-200 text-[#1F2937] rounded-bl-none border border-gray-100"
        }`}
      >
        {/* Copy Button - Positioned Top Right */}
        {!isUser && (
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-gray-300"
            title="Copy message"
          >
            {copied ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600"><polyline points="20 6 9 17 4 12"></polyline></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            )}
          </button>
        )}

        <div className={!isUser ? "pr-5" : ""}>
          {message.text}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
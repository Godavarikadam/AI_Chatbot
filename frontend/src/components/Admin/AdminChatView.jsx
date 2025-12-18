// import { useState, useEffect } from "react";
// import { getMessagesByChat } from "../../api/messageApi";

// const AdminChatView = ({ chat }) => {
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (!chat) return;

//     const fetchMessages = async () => {
//       setLoading(true);
//       try {
//         const token = localStorage.getItem("token");
//         const res = await getMessagesByChat(chat._id, token);
//         setMessages(res.data);
//       } catch (err) {
//         console.error("Failed to load messages", err);
//         setMessages([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMessages();
//   }, [chat]);

//   if (!chat)
//     return (
//       <div className="flex-1 flex items-center justify-center text-gray-500">
//         Select a chat to view messages
//       </div>
//     );

//   return (
//     <div className="flex-1 flex flex-col">
//       {/* Header */}
//       <div className="h-14 bg-white border-b px-6 flex items-center">
//         <div>
//           <h3 className="font-semibold">{chat.title}</h3>
//         </div>
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-6 space-y-4">
//         {loading ? (
//           <p className="text-gray-500">Loading messages...</p>
//         ) : messages.length === 0 ? (
//           <p className="text-gray-500">No messages in this chat</p>
//         ) : (
//           messages.map((msg) => (
//             <div
//               key={msg._id}
//               className={`max-w-xl px-4 py-2 rounded-lg text-sm ${
//                 msg.sender === "user" ? "bg-gray-200" : "bg-white border"
//               }`}
//             >
//               {msg.text}
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminChatView;


import { useState, useEffect, useRef } from "react";
import { getMessagesByChat } from "../../api/messageApi";

const AdminChatView = ({ chat }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (!chat) return;

    const fetchMessages = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        const res = await getMessagesByChat(chat._id, token);
        setMessages(res.data);
      } catch (err) {
        console.error("Failed to load messages", err);
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [chat]);

  if (!chat) return null;

  return (
    <div className="flex flex-col h-full bg-[#f9fafb]">
      {/* Header with Read-Only Badge */}
      {/* <div className="h-10 bg-[#1B3C53] border-b px-6 flex items-center justify-between flex-shrink-0 shadow-sm"> */}
        {/* <div className="flex items-center gap-2">
          <h3 className="font-semibold text-[14px] text-white">{chat.title || "Conversation"}</h3>
          <span className="text-[10px] bg-slate-100 text-black px-2 py-0.5 rounded-full font-noemal  border">
            Read Only
          </span>
        </div> */}
      {/* </div> */}

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar"
      >
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full space-y-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <p className="text-xs text-slate-400">Decrypting messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-sm text-slate-400 italic">This conversation has no message history.</p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              
              return (
                <div
                  key={msg._id}
                  className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`relative max-w-[85%] md:max-w-[70%] px-4 py-2 shadow-sm text-[12px] leading-relaxed ${
                      isUser
                        ? "bg-[#1B3C53] text-white rounded-2xl rounded-br-none" 
                        : "bg-gray-200 border border-gray-200 text-black rounded-2xl rounded-bl-none"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    
                    <div className={`flex items-center gap-2 mt-1.5 opacity-60 ${isUser ? "justify-end" : "justify-start"}`}>
                        <p className={`text-[9px] font-medium ${isUser ? "text-[blue-100]" : "text-black"}`}>
                          {msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ""}
                        </p>
                    </div>
                  </div>
                </div>
              );
            })}
            
            {/* End of conversation marker */}
            <div className="pt-8 flex justify-center">
                <div className="h-px w-16 bg-slate-200 self-center"></div>
                <span className="px-4 text-[10px] text-slate-400 uppercase tracking-widest font-bold">End of Log</span>
                <div className="h-px w-16 bg-slate-200 self-center"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminChatView;
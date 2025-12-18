// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { useAuth } from "../context/AuthContext";
// // import { getChats, createChat } from "../api/chatApi";
// // import Header from "../components/Common/Header";
// // import Chat from "../components/Chat/ChatContainer";
// // import ChatMenu from "../components/Chat/ChatMenu";


// // const ChatPage = () => {
// //   const { token } = useAuth();
// //   const navigate = useNavigate();
// //   const [loading, setLoading] = useState(true);
// //   const [chats, setChats] = useState([]);
// //   const [activeChat, setActiveChat] = useState(null);

// //   const currentToken = token || localStorage.getItem("token");

// //   useEffect(() => {
// //     if (!currentToken) {
// //       navigate("/login");
// //       return;
// //     }

// //     const loadChats = async () => {
// //       try {
// //         const res = await getChats();
// //         setChats(res.data);
// //         if (res.data.length > 0) setActiveChat(res.data[0]);
// //       } catch (err) {
// //         console.error("Error loading chats:", err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     loadChats();
// //   }, [currentToken, navigate]);

// //   const handleCreateChat = async () => {
// //     const title = prompt("Enter chat title:");
// //     if (!title?.trim()) return;

// //     try {
// //       const res = await createChat(title);
// //       setChats((prev) => [res.data,...prev]);
// //       setActiveChat(res.data);
// //     } catch (err) {
// //       console.error("Error creating chat:", err);
// //     }
// //   };

// //   if (loading) return <div>Loading...</div>;

// //   return (
// //     <div className="h-screen flex flex-col bg-[#1B3C53]"  >
    
// //       <Header className="fixed top-0 left-0 w-full z-50  shadow-md px-6 py-4 flex items-center justify-between"/>

// //       {/* 🔹 Main Chat Layout */}
// //       <div className="flex flex-1 overflow-hidden  " >
// //         {/* Chat List */}
// //         <div className="w-1/4 border-r px-3  py-1 flex flex-col bg-gray-50" style={{backgroundColor:"#1B3C53"}}>
// //           <button
// //             onClick={handleCreateChat}
// //             className="w-full text-[14px] bg-[#456882] text-white py-2 rounded mb-3"
// //           >
// //             + New Chat
// //           </button>

// //           <div className="flex-1 overflow-y-auto">
// //   {chats.length === 0 ? (
// //     <p className="text-white">No chats yet.</p>
// //   ) : (
// //     chats.map((chat) => (
// //       <div
// //         key={chat._id}
// //         onClick={() => setActiveChat(chat)}
// //         className={`p-2 mb-2 rounded cursor-pointer flex items-center justify-between hover:bg-[#456882] {
// //           activeChat?._id === chat._id ? "bg-gray-300" : ""
// //         }`}
// //       >
// //         {/* Chat info */}
// //         <div className="overflow-hidden pr-2">
// //           <h4 className="font-semibold text-white truncate">{chat.title}</h4>
// //           <p className="text-sm text-white truncate">
// //             {chat.lastMessage || "No messages yet"}
// //           </p>
// //         </div>

// //         {/* 3-dot menu */}
// //         <ChatMenu chat={chat} setChats={setChats} />
// //       </div>
// //     ))
// //   )}
// // </div>

// //         </div>

// //         {/* Chat Window */}
// //         <div className="flex-1 flex flex-col">
// //           {activeChat ? (
// //             <Chat chat={activeChat} />
// //           ) : (
// //             <p className="p-4 text-gray-500">
// //               Select a chat to start messaging
// //             </p>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ChatPage;


// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { getChats, createChat } from "../api/chatApi";
// import Header from "../components/Common/Header";
// import Chat from "../components/Chat/ChatContainer";
// import ChatMenu from "../components/Chat/ChatMenu";
// import toast, { Toaster } from "react-hot-toast";

// const ChatPage = () => {
//   const { token } = useAuth();
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(true);
//   const [chats, setChats] = useState([]);
//   const [activeChat, setActiveChat] = useState(null);

//   const currentToken = token || localStorage.getItem("token");

//   useEffect(() => {
//     if (!currentToken) {
//       toast.error("Session expired. Please login again.");
//       navigate("/login");
//       return;
//     }

//     const loadChats = async () => {
//       const toastId = toast.loading("Loading chats...");
//       try {
//         const res = await getChats();
//         setChats(res.data);
//         if (res.data.length > 0) setActiveChat(res.data[0]);
//         toast.success("Chats loaded", { id: toastId });
//       } catch (err) {
//         toast.error("Failed to load chats", { id: toastId });
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadChats();
//   }, [currentToken, navigate]);

//   const handleCreateChat = async () => {
//     const title = window.prompt("Enter chat title");
//     if (!title?.trim()) {
//       toast.error("Chat title cannot be empty");
//       return;
//     }

//     const toastId = toast.loading("Creating chat...");
//     try {
//       const res = await createChat(title);
//       setChats((prev) => [res.data, ...prev]);
//       setActiveChat(res.data);
//       toast.success("Chat created successfully", { id: toastId });
//     } catch (err) {
//       toast.error("Failed to create chat", { id: toastId });
//       console.error(err);
//     }
//   };

//   return (
//     <div className="h-screen flex flex-col bg-[#1B3C53]">
//       <Toaster position="top-right" />

//       <Header className="fixed top-0 left-0 w-full z-50 shadow-md px-6 py-4 flex items-center justify-between" />

//       <div className="flex flex-1 overflow-hidden">
//         {/* Chat List */}
//         <div
//           className="w-1/4 border-r px-3 py-1 flex flex-col"
//           style={{ backgroundColor: "#1B3C53" }}
//         >
//           <button
//             onClick={handleCreateChat}
//             className="w-full text-[14px] bg-[#456882] text-white py-2 rounded mb-3"
//           >
//             + New Chat
//           </button>

//           <div className="flex-1 overflow-y-auto">
//             {chats.map((chat) => (
//               <div
//                 key={chat._id}
//                 onClick={() => setActiveChat(chat)}
//                 className={`p-2 mb-2 rounded cursor-pointer flex items-center justify-between hover:bg-[#456882] ${
//                   activeChat?._id === chat._id ? "bg-[#456882]" : ""
//                 }`}
//               >
//                 <div className="overflow-hidden pr-2">
//                   <h4 className="font-normal text-[15px] text-white truncate">
//                     {chat.title}
//                   </h4>
//                   <p className="text-[12px] text-white truncate">
//                     {chat.lastMessage || "Start chatting"}
//                   </p>
//                 </div>

//                 <ChatMenu chat={chat} setChats={setChats} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Chat Window */}
//         <div className="flex-1 flex flex-col">
//           {activeChat && <Chat chat={activeChat} />}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatPage;



// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import toast, { Toaster } from "react-hot-toast";

// import { useAuth } from "../context/AuthContext";
// import { getChats, createChat } from "../api/chatApi";

// import Header from "../components/Common/Header";
// import Chat from "../components/Chat/ChatContainer";
// import ChatMenu from "../components/Chat/ChatMenu";

// const ChatPage = () => {
//   const { token } = useAuth();
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(true);
//   const [chats, setChats] = useState([]);
//   const [activeChat, setActiveChat] = useState(null);

//   // 🔹 New chat UI state
//   const [showNewChat, setShowNewChat] = useState(false);
//   const [chatTitle, setChatTitle] = useState("");

//   const currentToken = token || localStorage.getItem("token");

//   // 🔹 Load chats
//   useEffect(() => {
//     if (!currentToken) {
//       toast.error("Session expired. Please login again.");
//       navigate("/login");
//       return;
//     }

//     const loadChats = async () => {
//   try {
//     const res = await getChats();
//     setChats(res.data);
//     if (res.data.length > 0) setActiveChat(res.data[0]);
//   } catch (err) {
//     toast.error("Failed to load chats");
//     console.error(err);
//   } finally {
//     setLoading(false);
//   }
// };


//     loadChats();
//   }, [currentToken, navigate]);

//   // 🔹 Create new chat
//   const handleCreateChat = async () => {
//     if (!chatTitle.trim()) {
//       toast.error("Chat title is required");
//       return;
//     }

//     const toastId = toast.loading("Creating chat...");
//     try {
//       const res = await createChat(chatTitle);
//       setChats((prev) => [res.data, ...prev]);
//       setActiveChat(res.data);

//       toast.success("Chat created", { id: toastId });
//       setChatTitle("");
//       setShowNewChat(false);
//     } catch (err) {
//       toast.error("Failed to create chat", { id: toastId });
//       console.error(err);
//     }
//   };

//   if (loading) return null;

//   return (
//     <div className="h-screen flex flex-col bg-[#1B3C53]">
//       <Toaster position="top-right" />

//       {/* 🔹 Header */}
//       <Header className="fixed top-0 left-0 w-full z-50 shadow-md px-6 py-4 flex items-center justify-between" />

//       {/* 🔹 Main Layout */}
//       <div className="flex flex-1 overflow-hidden ">
//         {/* 🔹 Chat List */}
//         <div
//           className="w-1/4 border-r px-3 py-2 flex flex-col"
//           style={{ backgroundColor: "#1B3C53" }}
//         >
//           <button
//             onClick={() => setShowNewChat(true)}
//             className="w-full text-[14px] bg-[#456882] text-white py-2 rounded mb-2"
//           >
//             + New Chat
//           </button>

//           {/* 🔹 New Chat Input */}
//           {showNewChat && (
//             <div className="mb-3">
//               <input
//                 type="text"
//                 value={chatTitle}
//                 onChange={(e) => setChatTitle(e.target.value)}
//                 placeholder="Enter chat title"
//                 autoFocus
//                 className="w-full px-3 py-1 text-[14px] rounded bg-[#2d536e] text-white outline-none"
//               />

//               <div className="flex gap-2 mt-2">
//                 <button
//                   onClick={handleCreateChat}
//                   className="flex-1 bg-green-600 text-[14px] text-white py-1 rounded"
//                 >
//                   Create
//                 </button>
//                 <button
//                   onClick={() => {
//                     setShowNewChat(false);
//                     setChatTitle("");
//                   }}
//                   className="flex-1 bg-gray-500 text-[14px] text-white py-1 rounded"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* 🔹 Chat Items */}
//           <div className="flex-1 overflow-y-auto ">
//             {chats.map((chat) => (
//               <div
//                 key={chat._id}
//                 onClick={() => setActiveChat(chat)}
//                 className={`p-2 mb-2 rounded cursor-pointer  flex items-center justify-between hover:bg-[#456882] ${
//                   activeChat?._id === chat._id ? "bg-[#456882]" : ""
//                 }`}
//               >
//                 <div className="overflow-hidden pr-2 ">
//                   <h4 className=" text-[14px] text-white truncate">
//                     {chat.title}
//                   </h4>
//                   <p className="text-[12px] text-white truncate">
//                     {chat.lastMessage || "Start chatting"}
//                   </p>
//                 </div>

//                 <ChatMenu chat={chat} setChats={setChats} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* 🔹 Chat Window */}
//         <div className="flex-1 flex flex-col">
//           {activeChat && <Chat chat={activeChat} />}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatPage;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

import { useAuth } from "../context/AuthContext";
import { getChats, createChat } from "../api/chatApi";

import Header from "../components/Common/Header";
import Chat from "../components/Chat/ChatContainer";
import ChatMenu from "../components/Chat/ChatMenu";

// Standard Lucide-style Icons (You can replace with your icon library)
const SidebarIcon = ({ isOpen }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {isOpen ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
);

const ChatPage = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  // 🔹 UI States
  const [showNewChat, setShowNewChat] = useState(false);
  const [chatTitle, setChatTitle] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // GPT Sidebar State

  const currentToken = token || localStorage.getItem("token");

  useEffect(() => {
    if (!currentToken) {
      toast.error("Session expired. Please login again.");
      navigate("/login");
      return;
    }

    const loadChats = async () => {
      try {
        const res = await getChats();
        setChats(res.data);
        if (res.data.length > 0) setActiveChat(res.data[0]);
      } catch (err) {
        toast.error("Failed to load chats");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadChats();
  }, [currentToken, navigate]);

  const handleCreateChat = async () => {
    if (!chatTitle.trim()) {
      toast.error("Chat title is required");
      return;
    }

    const toastId = toast.loading("Creating chat...");
    try {
      const res = await createChat(chatTitle);
      setChats((prev) => [res.data, ...prev]);
      setActiveChat(res.data);
      toast.success("Chat created", { id: toastId });
      setChatTitle("");
      setShowNewChat(false);
    } catch (err) {
      toast.error("Failed to create chat", { id: toastId });
      console.error(err);
    }
  };

  if (loading) return null;

  return (
    <div className="h-screen flex flex-col bg-[#1B3C53] overflow-hidden">
      <Toaster position="top-right" />

      {/* 🔹 Header */}
      <Header className="fixed top-0 left-0 w-full z-50 shadow-md px-6 py-4 flex items-center justify-between" />

      {/* 🔹 Main Layout Container */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* 🔹 Sidebar Toggle Button (Floating) */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className={`absolute top-1/2 -translate-y-1/2 z-50 bg-[#456882] text-white p-1 rounded-r-md border border-l-0 border-gray-500 hover:bg-[#5a81a0] transition-all duration-300 shadow-xl ${
            isSidebarOpen ? "left-[260px]" : "left-0"
          }`}
          title={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          <SidebarIcon isOpen={isSidebarOpen} />
        </button>

        {/* 🔹 Sidebar (Chat List) */}
        <aside
          className={`h-full border-r border-gray-700 transition-all duration-300 ease-in-out flex flex-col overflow-hidden ${
            isSidebarOpen ? "w-[260px] opacity-100" : "w-0 opacity-0"
          }`}
          style={{ backgroundColor: "#1B3C53" }}
        >
          {/* Inner wrapper with fixed width prevents content from jumping during animation */}
          <div className="w-[260px] p-3 flex flex-col h-full">
            <button
              onClick={() => setShowNewChat(true)}
              className="w-full text-[14px] font-medium bg-[#456882] hover:bg-[#5a81a0] text-white py-2.5 rounded-lg mb-4 transition-colors border border-gray-500"
            >
              + New Chat
            </button>

            {/* 🔹 New Chat Input Section */}
            {showNewChat && (
              <div className="mb-4 p-2 bg-[#2d536e] rounded-lg">
                <input
                  type="text"
                  value={chatTitle}
                  onChange={(e) => setChatTitle(e.target.value)}
                  placeholder="Enter chat title..."
                  autoFocus
                  className="w-full px-3 py-2 text-[13px] rounded bg-[#1B3C53] text-white outline-none border border-gray-600 focus:border-blue-400"
                />
                <div className="flex gap-2 mt-2">
                  <button onClick={handleCreateChat} className="flex-1 bg-green-600 hover:bg-green-700 text-[12px] text-white py-1.5 rounded">
                    Create
                  </button>
                  <button onClick={() => { setShowNewChat(false); setChatTitle(""); }} className="flex-1 bg-gray-600 hover:bg-gray-700 text-[12px] text-white py-1.5 rounded">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* 🔹 Chat List Items */}
            <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {chats.map((chat) => (
                <div
                  key={chat._id}
                  onClick={() => setActiveChat(chat)}
                  className={`group p-3 rounded-lg cursor-pointer flex items-center justify-between transition-all ${
                    activeChat?._id === chat._id ? "bg-[#456882] shadow-inner" : "hover:bg-[#2d536e]"
                  }`}
                >
                  <div className="overflow-hidden flex-1">
                    <h4 className="text-[14px] text-white font-medium truncate">
                      {chat.title}
                    </h4>
                    <p className="text-[11px] text-gray-300 truncate opacity-80">
                      {chat.lastMessage || "No messages yet"}
                    </p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChatMenu chat={chat} setChats={setChats} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

      
<main className="flex-1 flex flex-col bg-[#F9FAFB] relative overflow-hidden transition-all duration-300">
  

  <div className="flex-1 flex flex-col mx-4 md:mx-20 my-4 bg-white rounded-lg  shadow-sm border border-[#213448] overflow-hidden">
    
    {activeChat ? (
      <Chat chat={activeChat} />
    ) : (
      <div className="flex-1 flex flex-col items-center justify-center text-[#1B3C53] opacity-60 bg-gray-50">
   
        <p className="text-xl font-semibold tracking-tight">
          Select a conversation to start
        </p>
        <p className="text-sm opacity-70 mt-2">
          Pick a chat from the sidebar or create a new one.
        </p>
      </div>
    )}
    
  </div>
</main>
      </div>
    </div>
  );
};

export default ChatPage;
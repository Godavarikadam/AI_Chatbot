
// import { useState, useEffect } from "react";
// import Header from "../components/Common/Header";
// import AdminChatList from "../components/Admin/AdminChatList";
// import AdminChatView from "../components/Admin/AdminChatView";
// import api from "../api/axios";

// const AdminDashboard = () => {
//   const [users, setUsers] = useState([]);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [selectedChat, setSelectedChat] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
  
//   // Dynamic state for the middle section chat count
//   const [chatCount, setChatCount] = useState(0);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const res = await api.get("/users");
//         setUsers(res.data);
//       } catch (err) {
//         console.error("Failed to fetch users", err);
//       }
//     };
//     fetchUsers();
//   }, []);

//   // Filter users based on search
//   const filteredUsers = users.filter((u) =>
//     (u.name || u.username || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (u.email || "").toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="h-screen flex flex-col  overflow-hidden">
//       <Header />

//       <div className="flex-1 flex overflow-hidden py-0.5 px-2 gap-3">
        
//         {/* PANEL 1: User Navigator */}
//         <section className="flex flex-col w-64 flex-shrink-0 rounded-lg  backdrop-blur-sm bg-[#1B3C53] overflow-hidden">
//           <div className="p-4 flex-shrink-0">
//             <div className="flex justify-between items-center mb-3  py-2 border-b">
//               <h2 className="text-[12px] font-normal text-white uppercase ">Users</h2>
//               <span className="bg-[#E3E3E3] text-slate-300 text-[10px] px-2 py-0.5 text-black  rounded-full border border-slate-600">
//                 {users.length}
//               </span>
//             </div>
//             <div className="relative">
//               <input 
//                 type="text" 
//                 placeholder="Find user..." 
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full bg-[#456882] border border-slate-700 rounded-lg px-2 py-1 text-sm focus:outline-none text-white"
//               />
//             </div>
//           </div>
          
//           <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar p-2 ">
//             {filteredUsers.map((user) => (
//               <button
//                 key={user._id}
//                 onClick={() => { setSelectedUser(user); setSelectedChat(null); setChatCount(0); }}
//                 className={`w-full text-left p-3 rounded-xl transition-all mb-1 flex items-center gap-3 group ${
//                   selectedUser?._id === user._id ? "bg-[#456882] text-white shadow-lg" : "hover:bg-[#456882]"
//                 }`}
//               >
//                 <div className={`w-1 h-1 flex-shrink-0 rounded-full ${selectedUser?._id === user._id ? "bg-white" : "bg-slate-600 group-hover:bg-white"}`} />
//                 <div className="min-w-0 flex-1">
//                   <p className=" text-white font-normal text-[14px] truncate tracking-tight">
//                     {user.email || user.email}
//                   </p>
//                   {/* <p className={`text-[11px] truncate leading-tight mt-0.5 ${selectedUser?._id === user._id ? "text-blue-100" : "text-slate-500"}`}>
//                     {user.email}
//                   </p> */}
//                 </div>
//               </button>
//             ))}
//           </div>
//         </section>

//         {/* PANEL 2: Middle Section (Chat List) */}
//         <section className={`transition-all duration-500 ease-in-out flex flex-col rounded-lg border border-white bg-[#1B3C53] overflow-hidden flex-shrink-0 ${
//           selectedUser ? "w-64  opacity-100" : "w-0 opacity-0 pointer-events-none"
//         }`}>
//           {selectedUser && (
//             <>
//               <div className="px-4 py-1 bg-[#1B3C53] border-b border-b-white flex justify-between items-center flex-shrink-0">
//                 <div className="flex flex-col">
//                   <span className="text-[12px] font-normal text-white uppercase ">Activity</span>
//                   <h2 className="text-xs font-bold text-white truncate max-w-[120px]">
//                     {selectedUser.name || selectedUser.username}
//                   </h2>
//                 </div>
                
//                 <div className="flex flex-col items-end">
//                   <span className="bg-blue-600 mt-1 mr-2 text-black text-[10px] px-2 py-0.5 rounded-lg  font-normal bg-[#E3E3E3] ">
//                     {chatCount}
//                   </span>
//                   <span className="text-[9px] text-white uppercase mt-1">Chats</span>
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto overflow-x-hidden p-2 custom-scrollbar ">
//                 <AdminChatList  
//                   selectedUser={selectedUser} 
//                   onSelectChat={setSelectedChat} 
//                   setChatCount={setChatCount} 
//                 />
//               </div>
//             </>
//           )}
//         </section>

//         {/* PANEL 3: Focus View */}
//         <section className={`transition-all duration-500 ease-in-out flex flex-col rounded-lg border border-slate-700/50 overflow-hidden ${
//           selectedChat ? "flex-1 bg-white text-slate-900 shadow-2xl" : "flex-0 w-0 opacity-0 invisible"
//         }`}>
//           {selectedChat ? (
//            <div className="h-full flex flex-col overflow-hidden">
//   {/* Header */}
//   <div className="px-4 py-2 border-b flex justify-between items-center bg-[#1B3C53] flex-shrink-0">
    
   
//     <h3 className=" text-[14px] text-white truncate flex items-center gap-2">
//       {selectedChat?.title || "Chat"}

//       <span className="text-[10px] px-1 py-0.5 rounded bg-slate-200 text-gray-800  tracking-wide">
//         Read only
//       </span>
//     </h3>

//     {/* Right: Close */}
//     <button
//       onClick={() => setSelectedChat(null)}
//       className="text-white hover:text-red-500 text-[10px] font-semibold transition-colors uppercase tracking-widest"
//     >
//       Close
//     </button>
//   </div>

//   {/* Chat Body */}
//   <div className="flex-1 overflow-y-auto overflow-x-hidden bg-white custom-scrollbar">
//     <AdminChatView chat={selectedChat} />
//   </div>
// </div>

//           ) : null}
//         </section>

//         {/* INNOVATIVE EMPTY STATE */}
//        {!selectedUser && (
//   <div className="flex-1 flex flex-col items-center justify-center bg-[#0a0f1d] rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden group p-8">
//     {/* Animated Background Scan Line */}
//     <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent h-32 w-full animate-scan pointer-events-none opacity-50"></div>
    
//     {/* Decorative background circle */}
//     <div className="absolute w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -z-10 animate-pulse"></div>

//     <div className="relative z-10 flex flex-col items-center max-w-sm text-center">
//       {/* Icon Section */}
      

//       {/* Main Stats & Content */}
//       <div className="space-y-4">
        
//         <h2 className="text-3xl font-bold text-white tracking-tight">
//           {users.length} <span className="text-slate-500 text-lg font-medium">Users found</span>
//         </h2>

//         <div className="space-y-2">
//           <p className="text-slate-400 text-sm leading-relaxed">
//             Please select a user from the <b className="text-slate-200">Users</b> panel on the left to inspect individual chat sessions and message logs.
//           </p>
//         </div>
//       </div>

//       {/* Visual divider */}
//       <div className="flex items-center gap-4 w-full mt-10 opacity-30">
//         <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-500"></div>
//         <div className="w-1.5 h-1.5 rounded-full bg-slate-500"></div>
//         <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-500"></div>
//       </div>

      
//     </div>
//   </div>
// )}
//       </div>

      
//     </div>
//   );
// };

// export default AdminDashboard;




import { useState, useEffect } from "react";
import Header from "../components/Common/Header";
import AdminChatList from "../components/Admin/AdminChatList";
import AdminChatView from "../components/Admin/AdminChatView";
import api from "../api/axios";

// Sidebar Toggle Icon
const SidebarIcon = ({ isOpen }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {isOpen ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
);

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [chatCount, setChatCount] = useState(0);
  
  // 🔹 New State for Sidebar Toggle
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");
        setUsers(res.data);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((u) =>
    (u.name || u.username || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (u.email || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#0a0f1d]">
      <Header />

      <div className="flex-1 flex overflow-hidden relative p-2 gap-3">
        
        {/* 🔹 TOGGLE BUTTON (Floating) */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className={`absolute top-6 z-50 bg-[#456882] text-white p-1.5 rounded-r-md border border-l-0 border-slate-600 shadow-xl transition-all duration-300 ${
            isSidebarOpen ? "left-[256px]" : "left-0"
          }`}
        >
          <SidebarIcon isOpen={isSidebarOpen} />
        </button>

        {/* PANEL 1: User Navigator (Collapsible) */}
        <section 
          className={`flex flex-col rounded-lg backdrop-blur-sm bg-[#1B3C53] overflow-hidden transition-all duration-300 ease-in-out ${
            isSidebarOpen ? "w-64 opacity-100" : "w-0 opacity-0"
          }`}
        >
          {/* Inner Wrapper to prevent content "squishing" */}
          <div className="w-64 flex flex-col h-full">
            <div className="p-4 flex-shrink-0">
              <div className="flex justify-between items-center mb-3 py-2 border-b border-slate-700">
                <h2 className="text-[12px] font-normal text-white uppercase tracking-wider">Users</h2>
                <span className="bg-[#E3E3E3] text-black text-[10px] px-2 py-0.5 rounded-full border border-slate-600 font-bold">
                  {users.length}
                </span>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Find user..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#456882] border border-slate-700 rounded-lg px-2 py-1.5 text-sm focus:outline-none text-white placeholder-slate-300"
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
              {filteredUsers.map((user) => (
                <button
                  key={user._id}
                  onClick={() => { setSelectedUser(user); setSelectedChat(null); setChatCount(0); }}
                  className={`w-full text-left p-3 rounded-xl transition-all mb-1 flex items-center gap-3 group ${
                    selectedUser?._id === user._id ? "bg-[#456882] text-white shadow-lg" : "hover:bg-[#456882]/50 text-slate-300"
                  }`}
                >
                  <div className={`w-1.5 h-1.5 flex-shrink-0 rounded-full ${selectedUser?._id === user._id ? "bg-white" : "bg-slate-600 group-hover:bg-white"}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-white font-normal text-[13px] truncate tracking-tight">
                      {user.email}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PANEL 2: Middle Section (Chat List) */}
        <section className={`transition-all duration-500 ease-in-out flex flex-col rounded-lg border border-white/10 bg-[#1B3C53] overflow-hidden flex-shrink-0 ${
          selectedUser ? "w-72 opacity-100" : "w-0 opacity-0 pointer-events-none"
        }`}>
          {selectedUser && (
            <>
              <div className="px-4 py-3 bg-[#1B3C53] border-b border-white/20 flex justify-between items-center">
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-normal text-slate-400 uppercase">Activity</span>
                  <h2 className="text-xs font-bold text-white truncate">
                    {selectedUser.name || selectedUser.username || selectedUser.email}
                  </h2>
                </div>
                <div className="flex flex-col items-end flex-shrink-0">
                  <span className="text-black text-[10px] px-2 py-0.5 rounded-lg font-bold bg-[#E3E3E3]">
                    {chatCount}
                  </span>
                  <span className="text-[9px] text-white uppercase mt-1">Chats</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
                <AdminChatList  
                  selectedUser={selectedUser} 
                  onSelectChat={setSelectedChat} 
                  setChatCount={setChatCount} 
                />
              </div>
            </>
          )}
        </section>

        {/* PANEL 3: Focus View (The main content that adjusts) */}
        <section className={`transition-all duration-500 ease-in-out flex flex-col rounded-lg border border-slate-700/50 overflow-hidden ${
          selectedChat ? "flex-1 bg-white shadow-2xl" : "w-0 flex-0 opacity-0 invisible"
        }`}>
          {selectedChat && (
            <div className="h-full flex flex-col overflow-hidden">
              <div className="px-4 py-3 border-b flex justify-between items-center bg-[#1B3C53] flex-shrink-0">
                <h3 className="text-[14px] text-white truncate flex items-center gap-2 font-medium">
                  {selectedChat?.title || "Conversation Log"}
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-white border border-white/20 uppercase">
                    Read only
                  </span>
                </h3>
                <button
                  onClick={() => setSelectedChat(null)}
                  className="text-slate-300 hover:text-white text-[10px] font-bold transition-colors uppercase tracking-widest"
                >
                  Close
                </button>
              </div>
              <div className="flex-1 overflow-y-auto bg-gray-50 custom-scrollbar">
                <AdminChatView chat={selectedChat} />
              </div>
            </div>
          )}
        </section>

        {/* INNOVATIVE EMPTY STATE (Shown when no user is picked) */}
        {!selectedUser && (
          <div className="flex-1 flex flex-col items-center justify-center bg-[#0d1425] rounded-xl border border-slate-800 shadow-inner relative overflow-hidden p-8">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center max-w-sm text-center">
              
              <h2 className="text-2xl font-bold text-white mb-2">
                Admin Console
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Currently tracking <b className="text-blue-400">{users.length}</b> users. Select a profile from the left sidebar to view their activity logs and chat history.
              </p>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 uppercase tracking-[0.2em]">
                <div className="w-8 h-px bg-slate-800"></div>
                System Ready
                <div className="w-8 h-px bg-slate-800"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
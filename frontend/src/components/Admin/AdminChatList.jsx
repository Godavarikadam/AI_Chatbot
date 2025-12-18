import { useEffect, useState } from "react";
import api from "../../api/axios";

// Added setChatCount to the props here
const AdminChatList = ({ selectedUser, onSelectChat, setChatCount }) => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedUser) {
      setChats([]);
      if (setChatCount) setChatCount(0); // Reset count if no user
      return;
    }

    const fetchChats = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/chat/user/${selectedUser._id}`);
        setChats(res.data);
        
        // This updates the badge in the Dashboard
        if (setChatCount) {
          setChatCount(res.data.length); 
        }
      } catch (err) {
        console.error("Failed to fetch chats", err);
        setChats([]);
        if (setChatCount) setChatCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
  }, [selectedUser, setChatCount]); // Added setChatCount to dependency array

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar ">
      {loading ? (
        <div className="p-4 text-slate-500 text-xs animate-pulse">Scanning history...</div>
      ) : chats.length === 0 ? (
        <div className="p-4 text-slate-500 text-xs italic">No chats found</div>
      ) : (
        chats.map((chat) => (
          <div
            key={chat._id}
            onClick={() => onSelectChat(chat)}
            className="p-4 border-b border-slate-700/30 cursor-pointer hover:bg-slate-700/30 transition-colors group"
          >
            <p className="font-medium text-sm text-slate-300 group-hover:text-blue-400 truncate">
              {chat.title || "Untitled Session"}
            </p>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">
              View Log
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminChatList;
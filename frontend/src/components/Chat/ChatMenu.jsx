import { useState, useRef, useEffect } from "react";
import { FiMoreVertical } from "react-icons/fi";
import toast from "react-hot-toast";
import { getMessagesByChat } from "../../api/messageApi";
import { renameChat, deleteChat } from "../../api/chatApi";

const ChatMenu = ({ chat, setChats }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleRename = async () => {
    const newTitle = prompt("Enter new chat name:", chat.title);
    if (!newTitle?.trim()) return;

    try {
      const res = await renameChat(chat._id, newTitle);
      setChats((prev) =>
        prev.map((c) => (c._id === chat._id ? res.data : c))
      );
      toast.success("Chat renamed");
    } catch {
      toast.error("Rename failed");
    } finally {
      setOpen(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this chat?")) return;

    try {
      await deleteChat(chat._id);
      setChats((prev) => prev.filter((c) => c._id !== chat._id));
      toast.success("Chat deleted");
    } catch {
      toast.error("Delete failed");
    } finally {
      setOpen(false);
    }
  };

  const handleCopyChat = async () => {

    try {
        const token=localStorage.getItem("token");
        if(!token) throw new Error("No token forund")



      const res = await getMessagesByChat(chat._id,token);
      console.log(res.data);

      const chatText = res.data
        .map((msg) => `[${msg.sender.toUpperCase()}] ${msg.text}`)
        .join("\n");

      const finalText = `Chat: ${chat.title}\n\n${chatText}`;

      await navigator.clipboard.writeText(finalText);
      toast.success("Chat copied to clipboard");
    } catch {
      toast.error("Failed to copy chat");
    } finally {
      setOpen(false);
    }
  };

  return (
    <div
      ref={menuRef}
      className="relative"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="p-1 rounded hover:bg-gray-200"
      >
        <FiMoreVertical />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-20 text-[14px] bg-white border rounded-lg shadow-lg z-30">
          <button
            onClick={handleRename}
            className="w-full px-2 py-1 text-left hover:bg-gray-100"
          >
         Rename
          </button>
          <button
            onClick={handleCopyChat}
            className="w-full px-2 py-1 text-left hover:bg-gray-100"
          >
             Copy
          </button>
          <button
            onClick={handleDelete}
            className="w-full px-2 py-1 text-left text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ChatMenu;

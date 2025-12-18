import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUser } from "react-icons/fa6";
import toast, { Toaster } from "react-hot-toast";

const Header = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Fetch user profile on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login", { replace: true });
          return;
        }

        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user profile:", err);
        toast.error("Failed to load user profile. Please login again.");
        navigate("/login", { replace: true });
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully.")
    navigate("/login", { replace: true });
  };
return (
    <header className="w-full h-14 bg-[#234C6A] border-b border-white px-6 flex items-center justify-between flex-shrink-0 z-50 mb-3">
      <Toaster position="top-right" />
      
      {/* LEFT SIDE: Application Branding */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-[#1B3C53] rounded-md flex items-center justify-center ">
          <span className="text-white text-xs font-black">C</span>
        </div>
        <h1 className="text-[13px] font-medium text-white tracking-widest uppercase italic">
          <span className="text-white not-italic ">Chatbot</span>
        </h1>
      </div>

      {/* RIGHT SIDE: User Context & Logout */}
      <div className="flex items-center gap-5">
        
        {/* User Greeting Section */}
        <div className="flex items-center  gap-2 py-1 px-3 bg-slate-800/40 rounded-full border border-slate-700/50" style={{backgroundColor:"#1B3C53"}}>
          {/* User Icon */}
          <div className="w-4 h-4 rounded-full bg-[#E3E3E3] border border-blue-500/50 flex items-center justify-center">
            
              <FaUser className="h-2 w-2 text-[#1B3C53]"/>
          </div>
          
          <h1 className="text-[12px] font-normal text-slate-300">
            Welcome, <span className="text-white font-semibold">{user?.email || "Admin"}</span>
          </h1>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="text-[11px] font-semibold text-white  hover:text-red-400 uppercase tracking-widest transition-all hover:translate-x-1"
        >
          Logout 
        </button>
      </div>
    </header>
  );
};

export default Header;
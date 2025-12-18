import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { FiMail, FiLock, FiLogIn, FiArrowRight } from "react-icons/fi";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);
      const res = await loginUser(formData.email, formData.password);
      const { token, user } = res.data;

      // Save token + user in context
      login(token, user);
      toast.success("Login successful");

      // Redirect based on role
      if (user.role === "admin") navigate("/admin", { replace: true });
      else navigate("/chat", { replace: true });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full py-3 pl-10 pr-4 bg-gray-50 border border-gray-300 rounded-lg placeholder-gray-500  ease-in-out";
  const iconBaseClass = "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none";

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100">
      <Toaster position="top-center" />

      {/* Left Hero Section */}
      <div className="hidden lg:flex w-1/2 bg-[#1B3C53] items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob top-10 left-10"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 bottom-10 right-10"></div>

        <div className="text-white z-10 text-center max-w-xs">
          <h1 className="text-5xl font-extrabold mb-4 leading-snug">
            Welcome Back!
          </h1>
          <p className="text-indigo-200 text-lg">
            Sign in to access your dashboard, manage chats, and explore advanced features.
          </p>
          <button
            className="mt-6 inline-flex items-center text-white bg-[#234C6A] px-6 py-3 rounded-full font-semibold hover:bg-[#234C6A] transition duration-300 shadow-lg"
            onClick={() => navigate("/")}
          >
            Learn More <FiArrowRight className="ml-2" />
          </button>
        </div>
      </div>

      {/* Right Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
      
        <div className="w-full max-w-md bg-white border border-gray-300 rounded-xl shadow-lg p-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Login
            </h2>
            <p className="text-gray-600">
              Enter your credentials to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="relative">
              <FiMail className={iconBaseClass} size={20} />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <FiLock className={iconBaseClass} size={20} />
              <input
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg text-lg font-semibold transition duration-300 ease-in-out shadow-lg transform hover:scale-[1.01] ${
                loading
                  ? "bg-[#1B3C53] text-white cursor-not-allowed"
                  : "bg-[#1B3C53] text-white hover:bg-[#234C6A]"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-gray-500 mt-8 text-md">
            Don’t have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="font-bold text-[#1B3C53] hover:text-[#456882] focus:outline-none transition"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

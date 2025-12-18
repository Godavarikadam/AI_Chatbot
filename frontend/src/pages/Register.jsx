import { useState } from "react";
import { registerUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { FiMail, FiLock, FiUser, FiArrowRight } from "react-icons/fi";

const Register = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await registerUser(formData.email, formData.password, formData.role);
      toast.success("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login", { replace: true }), 1000);
    } catch (err) {
      console.error("Registration error:", err);
      toast.error(
        err.response?.data?.message || "Registration failed. Check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full py-3 pl-10 pr-4 bg-gray-50 border border-gray-300 rounded-lg placeholder-gray-500  transition duration-150 ease-in-out";
  const iconBaseClass =
    "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none";

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100">
      <Toaster position="top-center" />

      {/* Left Hero Section */}
      <div className="hidden lg:flex w-1/2 bg-[#1B3C53] items-center justify-center p-12 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob top-10 left-10"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 bottom-10 right-10"></div>

        <div className="text-white z-10 text-center max-w-xs">
          <h1 className="text-5xl font-extrabold mb-4 leading-snug">
            Welcome to the Future of Work
          </h1>
          <p className="text-indigo-200 text-lg">
            Start your journey in minutes. Access advanced features and tools
            designed for high performance.
          </p>
          <button
            className="mt-6 inline-flex items-center text-white bg-[#234C6A] px-6 py-3 rounded-full font-semibold hover:bg-[#456882] transition duration-300 shadow-lg"
            onClick={() => navigate("/")}
          >
            Explore Features <FiArrowRight className="ml-2" />
          </button>
        </div>
      </div>

     <div className="w-full lg:w-1/2 flex items-center justify-center p-5 lg:p-8">
  <div className="w-full max-w-md bg-white border border-gray-300 rounded-xl shadow-lg p-8">
    <div className="mb-10 text-center">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">
        Create Your Account
      </h2>
      <p className="text-gray-600">
        Enter your details below to get started.
      </p>
    </div>

    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Email Field */}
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

      {/* Password Field */}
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

      {/* Role Selection */}
      <div className="relative">
        <FiUser className={iconBaseClass} size={20} />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className={inputClass + " appearance-none pr-10"}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-3 bg-[#1B3C53] rounded-lg text-medium font-semibold transition duration-300 ease-in-out shadow-lg hover:scale-105 ${
          loading
            ? " text-white cursor-not-allowed"
            : " text-white hover:bg-[#456882]"
        }`}
      >
        {loading ? "Creating Account..." : "Register"}
      </button>
    </form>

    {/* Login Link */}
    <p className="text-center text-gray-500 mt-8 text-md">
      Already have an account?{" "}
      <button
        type="button"
        onClick={() => navigate("/login")}
        className="font-semibold text-[#1B3C53] hover:text-[#456882] focus:outline-none transition"
      >
        Sign In Now
      </button>
    </p>
  </div>
</div>

    </div>
  );
};

export default Register;


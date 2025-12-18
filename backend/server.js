// import express from "express";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";
// import chatRoutes from "./routes/chatRoutes.js";
// import messageRoutes from "./routes/messageRoutes.js";
// import cors from "cors";
// import userRoutes from "./routes/userRoutes.js";
// // import geminiRoutes from "./routes/geminiRoutes.js";




// dotenv.config();
// connectDB();


// console.log("Gemini Key Loaded:", !!process.env.GEMINI_API_KEY);


// const app = express();
// app.use(express.json());
// app.use(cors());

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/chat", chatRoutes);
// app.use("/api/messages", messageRoutes);
// app.use("/api/users", userRoutes);

// app.use("/api/gemini", geminiRoutes);

// app.get("/", (req, res) => {
//   res.send("Chatbot Backend Running");
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import geminiRoutes from "./routes/geminiRoutes.js";





dotenv.config();
connectDB();


// console.log("Gemini Key Loaded:", !!process.env.GEMINI_API_KEY);


const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);
app.use("/api/gemini", geminiRoutes);


app.get("/", (req, res) => {
  res.send("Chatbot Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


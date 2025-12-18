import mongoose from "mongoose";

import Chat from "../models/Chat.js";


export const createChat = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "Chat title is required" });

    const chat = await Chat.create({
      userId: req.user._id,
      title,
    });

    res.status(201).json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user-specific chats
export const getUserChats = async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.json(chats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: get all chats
export const adminGetAllChats = async (req, res) => {
  try {
    const chats = await Chat.find().populate("userId", "name email");
    res.json(chats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const renameChat = async (req, res) => {
  const chat = await Chat.findByIdAndUpdate(
    req.params.chatId,
    { title: req.body.title },
    { new: true }
  );
  res.json(chat);
};

export const deleteChat = async (req, res) => {
  await Chat.findByIdAndDelete(req.params.chatId);
  res.json({ message: "Chat deleted" });
};

export const adminGetChatsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log("Admin requested chats for userId:", userId);

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      console.log("Invalid userId");
      return res.status(400).json({ message: "Invalid user ID" });
    }

    // Find chats and populate user info
    const chats = await Chat.find({ userId: new mongoose.Types.ObjectId(userId) })
      .sort({ createdAt: -1 })
      .populate("userId", "name email");

    console.log("Fetched chats:", chats);

    res.json(chats);
  } catch (err) {
    console.error("Error in adminGetChatsByUser:", err);
    res.status(500).json({ message: err.message });
  }
};


import axios from "axios";

const API = "http://localhost:5000/api/messages";

// Send message
export const sendMessage = (data, token) =>
  axios.post(API, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

// Get messages of a chat
export const getMessagesByChat = (chatId, token) =>
  axios.get(`${API}/${chatId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });


export const getMessages = (chatId, token) =>
  axios.get(`${API}/${chatId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
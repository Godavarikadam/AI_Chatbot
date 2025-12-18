// api/authApi.js
import axios from "axios";

const API = "http://localhost:5000/api/auth";

export const loginUser = (email, password) =>
  axios.post(`${API}/login`, { email, password });

export const registerUser = (email, password, role) =>
  axios.post(`${API}/register`, { email, password, role });

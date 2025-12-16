// client/src/lib/api.js
import axios from "axios";
import { useAuth } from "../context/AuthContext.jsx";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

// Add JWT to every request
api.interceptors.request.use((config) => {
  const { jwtToken } = useAuth();
  if (jwtToken) {
    config.headers.Authorization = `Bearer ${jwtToken}`;
  }
  return config;
});

export default api;
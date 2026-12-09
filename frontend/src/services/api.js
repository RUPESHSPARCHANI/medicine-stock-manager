import axios from "axios";

// Build the API base URL cleanly from VITE_API_URL (supports host-only or full URL)
const buildApiUrl = () => {
  const raw = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").trim().replace(/\/+$/, "");
  const withProtocol = raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
  return withProtocol.endsWith("/api") ? withProtocol : `${withProtocol}/api`;
};

const api = axios.create({
  baseURL: buildApiUrl(),
});

// Attach JWT token to every outgoing request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

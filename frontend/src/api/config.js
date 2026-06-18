import axios from "axios";

// In development, requests go through Vite proxy (/v1/* -> localhost:5000)
// In production, set VITE_API_URL env variable (e.g., https://green-iq-backend.onrender.com/v1/)
const BASE_URL = import.meta.env.VITE_API_URL || "/v1/";

/**
 * Creates an axios instance with the auth token from localStorage.
 * Falls back to a public instance if no token is available.
 *
 * @returns {import("axios").AxiosInstance} Configured axios instance
 */
export const createAuthAPI = () => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      headers.authorization = `Bearer ${token}`;
    }
  }

  return axios.create({
    baseURL: BASE_URL,
    headers,
  });
};

export const getApiUrl = () => BASE_URL.replace(/\/v1\/\/?$/, "");

export default BASE_URL;

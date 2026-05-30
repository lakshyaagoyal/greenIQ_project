import { createAuthAPI } from "./config";

const API = createAuthAPI();

export const registerUser = (formData) => API.post("/auth/register", formData);
export const loginUser = (formData) => API.post("/auth/login", formData);

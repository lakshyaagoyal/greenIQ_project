import { createAuthAPI } from "../config";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "/v1/";

const AuthAPI = createAuthAPI;

// Public endpoint (no auth needed for viewing)
export const getAllFaculty = async (params = {}) => {
  const { data } = await axios.get(`${BASE_URL}faculty`, { params });
  return data;
};

// Protected endpoints (admin only)
export const getFacultyById = async (id) => {
  const { data } = await AuthAPI().get(`/faculty/${id}`);
  return data;
};

export const createFaculty = async (facultyData) => {
  const { data } = await AuthAPI().post("/faculty", facultyData);
  return data;
};

export const updateFaculty = async (id, facultyData) => {
  const { data } = await AuthAPI().put(`/faculty/${id}`, facultyData);
  return data;
};

export const deleteFaculty = async (id) => {
  const { data } = await AuthAPI().delete(`/faculty/${id}`);
  return data;
};

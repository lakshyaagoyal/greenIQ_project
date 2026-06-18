import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

export const getResults = (params = {}) => AuthAPI().get("/results", { params });
export const getResultSummary = (params = {}) => AuthAPI().get("/results/summary", { params });
export const createResult = (data) => AuthAPI().post("/results", data);
export const updateResult = (id, data) => AuthAPI().put(`/results/${id}`, data);
export const deleteResult = (id) => AuthAPI().delete(`/results/${id}`);

import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

export const getFees = (params = {}) => AuthAPI().get("/fees", { params });
export const getFeeSummary = (params = {}) => AuthAPI().get("/fees/summary", { params });
export const createFee = (data) => AuthAPI().post("/fees", data);
export const updateFee = (id, data) => AuthAPI().put(`/fees/${id}`, data);
export const deleteFee = (id) => AuthAPI().delete(`/fees/${id}`);
export const recordPayment = (id, data) => AuthAPI().post(`/fees/${id}/pay`, data);

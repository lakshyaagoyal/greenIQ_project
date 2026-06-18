import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

export const getNotices = (params = {}) => AuthAPI().get("/notices", { params });
export const getNoticeStats = () => AuthAPI().get("/notices/stats");
export const createNotice = (data) => AuthAPI().post("/notices", data);
export const updateNotice = (id, data) => AuthAPI().put(`/notices/${id}`, data);
export const deleteNotice = (id) => AuthAPI().delete(`/notices/${id}`);

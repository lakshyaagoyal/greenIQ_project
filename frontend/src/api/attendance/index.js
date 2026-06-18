import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

export const getAttendance = (params = {}) => AuthAPI().get("/attendance", { params });
export const getAttendanceStats = (params = {}) => AuthAPI().get("/attendance/stats", { params });
export const markAttendance = (data) => AuthAPI().post("/attendance/mark", data);
export const bulkMarkAttendance = (records) => AuthAPI().post("/attendance/bulk", { records });
export const updateAttendance = (id, data) => AuthAPI().put(`/attendance/${id}`, data);

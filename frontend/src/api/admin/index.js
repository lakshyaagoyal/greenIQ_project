import { createAuthAPI } from "../config";

const AuthAPI = createAuthAPI;

// ===== DASHBOARD =====
export const getAdminDashboard = async () => {
  const { data } = await AuthAPI().get("/admin/dashboard");
  return data;
};

export const getAdminAnalytics = async () => {
  const { data } = await AuthAPI().get("/admin/analytics");
  return data;
};

// ===== STUDENTS =====
export const getAllStudents = async (params = {}) => {
  const { data } = await AuthAPI().get("/admin/students", { params });
  return data;
};

export const getStudentById = async (id) => {
  const { data } = await AuthAPI().get(`/admin/students/${id}`);
  return data;
};

export const createStudent = async (studentData) => {
  const { data } = await AuthAPI().post("/admin/students", studentData);
  return data;
};

export const updateStudent = async (id, studentData) => {
  const { data } = await AuthAPI().put(`/admin/students/${id}`, studentData);
  return data;
};

export const deleteStudent = async (id) => {
  const { data } = await AuthAPI().delete(`/admin/students/${id}`);
  return data;
};

// ===== ATTENDANCE =====
export const getMyAttendance = async () => {
  const { data } = await AuthAPI().get("/admin/my-attendance");
  return data;
};

export const markAttendance = async (records) => {
  const { data } = await AuthAPI().post("/admin/attendance", { records });
  return data;
};

export const getAllAttendance = async (params = {}) => {
  const { data } = await AuthAPI().get("/admin/attendance", { params });
  return data;
};

// ===== RESULTS =====
export const getMyResults = async () => {
  const { data } = await AuthAPI().get("/admin/my-results");
  return data;
};

export const addResult = async (resultData) => {
  const { data } = await AuthAPI().post("/admin/results", resultData);
  return data;
};

export const getAllResults = async (params = {}) => {
  const { data } = await AuthAPI().get("/admin/results", { params });
  return data;
};

export const updateResult = async (id, resultData) => {
  const { data } = await AuthAPI().put(`/admin/results/${id}`, resultData);
  return data;
};

// ===== FEES =====
export const getMyFees = async () => {
  const { data } = await AuthAPI().get("/admin/my-fees");
  return data;
};

export const addFee = async (feeData) => {
  const { data } = await AuthAPI().post("/admin/fees", feeData);
  return data;
};

export const getAllFees = async (params = {}) => {
  const { data } = await AuthAPI().get("/admin/fees", { params });
  return data;
};

export const updateFeePayment = async (id, feeData) => {
  const { data } = await AuthAPI().put(`/admin/fees/${id}`, feeData);
  return data;
};

// ===== NOTICES =====
export const getNotices = async (params = {}) => {
  const { data } = await AuthAPI().get("/admin/notices", { params });
  return data;
};

export const createNotice = async (noticeData) => {
  const { data } = await AuthAPI().post("/admin/notices", noticeData);
  return data;
};

export const deleteNotice = async (id) => {
  const { data } = await AuthAPI().delete(`/admin/notices/${id}`);
  return data;
};

// ===== CLASSES =====
export const getAllClasses = async () => {
  const { data } = await AuthAPI().get("/admin/classes");
  return data;
};

export const createClass = async (name) => {
  const { data } = await AuthAPI().post("/admin/classes", { name });
  return data;
};

// ===== ACTIVITY LOGS =====
export const getActivityLogs = async () => {
  const { data } = await AuthAPI().get("/admin/activity-logs");
  return data;
};

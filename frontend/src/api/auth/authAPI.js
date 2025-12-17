import api from "../../services/api";
const API_URL = "/auth";

export const authAPI = {
  login: (data) => api.post(`${API_URL}/login`, data),
  register: (data) => api.post(`${API_URL}/register`, data),
  forgotPassword: (data) => api.post(`${API_URL}/forgot-password`, data),
  verifyOTP: (data) => api.post(`${API_URL}/verify-otp`, data),
  resetPassword: (data) => api.post(`${API_URL}/reset-password`, data),
};

export default authAPI;

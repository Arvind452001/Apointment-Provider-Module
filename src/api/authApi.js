import { apiClient } from "./apiClient";

// Signup
export const signupUser = async (userData) => {
  const res = await apiClient.post("/auth/signup", userData);
  return res.data;
};

// Verify OTP
export const verifyOtp = async (userId, otp) => {
  const res = await apiClient.post("/auth/verify-otp", { userId, otp });
  return res.data;
};

// Resend OTP
export const resendOtp = async (email) => {
  const res = await apiClient.post("/auth/resend-otp", { email });
  return res.data;
};

// Login
export const loginUser = async (credentials) => {
  console.log("credentials",credentials)
  const res = await apiClient.post("/auth/login", credentials);
  const data = res.data;

  // same logic (unchanged)
  if (data.data) {
    localStorage.setItem("user", JSON.stringify(data.data));
    localStorage.setItem("authToken", data.data.token || "");
  }

  return data;
};

// Forgot Password
export const forgotPassword = async (email) => {
  const res = await apiClient.post("/auth/forgot-password", { email });
  return res.data;
};

// Verify Reset OTP
export const verifyResetOtp = async (userId, otp) => {
  const res = await apiClient.post("/auth/verify-reset-otp", { userId, otp });
  return res.data;
};

// Reset Password
export const resetPassword = async (
  userId,
  newPassword,
  confirmPassword
) => {
  const res = await apiClient.post("/auth/reset-password", {
    userId,
    newPassword,
    confirmPassword,
  });
  return res.data;
};
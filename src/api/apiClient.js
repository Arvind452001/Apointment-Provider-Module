import axios from "axios";
import Swal from "sweetalert2";

// const API_BASE_URL = "http://localhost:5000/api"


const API_BASE_URL =process.env.REACT_APP_API_URL ||"https://appointment.aitechnotech.in/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Request Interceptor (Add Token)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response Interceptor (Error Handling)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || "Something went wrong";

    Swal.fire({
      icon: "error",
      title: "Error",
      text: message,
    });

    return Promise.reject(error);
  }
);
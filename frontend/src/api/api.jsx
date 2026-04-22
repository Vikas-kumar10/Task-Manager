import axios from "axios";

// Create axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// 🔐 Request Interceptor (Attach Token)
API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");

    if (token) {
      req.headers.Authorization = token; // ✅ matches your backend
    }

    return req;
  },
  (error) => Promise.reject(error)
);

// ❌ Response Interceptor (Handle Errors Globally)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Unauthorized → redirect to login
      if (error.response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/";
      }

      // Show backend message
      alert(error.response.data.msg || "Something went wrong");
    }

    return Promise.reject(error);
  }
);

export default API;
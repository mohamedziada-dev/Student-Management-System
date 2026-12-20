import axios from "axios";

export const api = axios.create({
  baseURL: " https://dummyjson.com",
  timeout: 10000,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (err) => {
    return Promise.reject(err);
  },
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (err) => {
    return Promise.reject(err);
  },
);

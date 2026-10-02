import axios from "axios";

// Base configuration for our centralized API gateway client
export const apiClient = axios.create({
  baseURL: import.meta.env?.VITE_API_URL || "http://127.0.0.1:3000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to automatically inject the JWT token into headers
apiClient.interceptors.request.use(
  (config) => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to globalize error handling and unify server message extractions
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Intercept and extract explicit backend error messages to prevent standard Axios messages leaking to UI
    if (error.response?.data?.error) {
      error.message = error.response.data.error;
    }

    if (error.response && error.response.status === 401) {
      // Clear token and handle unauthorized context if we are running in the browser
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        // Emits a global cross-microfrontend synchronization event for the Host shell state machine
        window.dispatchEvent(new Event("auth:unauthorized"));
      }
    }
    return Promise.reject(error);
  },
);

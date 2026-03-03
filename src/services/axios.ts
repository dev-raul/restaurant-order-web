import axios from "axios";
import { toast } from "sonner";
import { getSession, signOut } from "next-auth/react";

let isRefreshing = false;
let failedQueue: any[] = [];
const processQueue = (error: any, token: any = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

export const httpClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_GATEWAY_URL,
  timeout: 60000,
});

httpClient.interceptors.request.use(
  async function (config) {
    if (process.env.NEXT_PUBLIC_X_API_KEY)
      config.headers["x-api-key"] = process.env.NEXT_PUBLIC_X_API_KEY;

    const session = await getSession();
    if (session?.accessToken)
      config.headers.Authorization = `Bearer ${session.accessToken}`;

    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 403 && typeof window !== "undefined") {
      window.location.href = "/forbidden";
    }

    if (error.response.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return httpClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      // Prevent loop and multiple requests
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newSession = await getSession();
        if (newSession?.error === "RefreshTokenError") throw error;

        originalRequest.headers.Authorization = `Bearer ${newSession?.accessToken}`;
        processQueue(null, newSession?.accessToken);
        return httpClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        signOut();
        toast.error("Sessão expirada!");
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  },
);

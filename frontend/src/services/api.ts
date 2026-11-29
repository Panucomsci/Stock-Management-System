import axios from "axios";
import { clearSession, getAccessToken } from "./session";

const api = axios.create({
    baseURL: import.meta.env.API_URL || "http://localhost:3000",
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 10000,
});

api.interceptors.request.use((config) => {
    const token = getAccessToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!axios.isAxiosError(error) || error.response?.status !== 401) {
            return Promise.reject(error);
        }

        const url = error.config?.url ?? "";

        if (!url.includes("/api/auth/login") && window.location.pathname !== "/login") {
            clearSession();
            window.location.assign("/login");
        }

        return Promise.reject(error);
    }
);

export function getApiMessage(error: unknown, fallback: string) {
    if (!axios.isAxiosError(error)) {
        return fallback;
    }

    if (!error.response) {
        return "Cannot connect to server. Please try again.";
    }

    const data = error.response.data;

    if (data && typeof data === "object") {
        const body = data as {
            message?: string;
            errors?: Record<string, string[] | undefined>;
        };

        if (body.errors) {
            for (const messages of Object.values(body.errors)) {
                if (messages?.[0]) {
                    return messages[0];
                }
            }
        }

        if (body.message) {
            return body.message;
        }
    }

    return fallback;
}

export default api;

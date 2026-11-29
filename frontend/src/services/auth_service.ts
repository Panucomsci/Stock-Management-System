import type { LoginApiResponse, LoginRequest } from "@/types/auth";
import api from "./api";
import { clearSession, saveSession } from "./session";

const authService = {
    async login(data: LoginRequest) {
        const response = await api.post<LoginApiResponse>("/api/auth/login", data);
        const payload = response.data.data;

        saveSession(payload.accessToken, payload.user);

        return payload;
    },

    logout() {
        clearSession();
    },
};

export default authService;

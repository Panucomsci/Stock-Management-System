import type { AuthUser } from "@/types/auth";

const TOKEN_KEY = "accessToken";
const USER_KEY = "authUser";

export function getAccessToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function getAuthUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);

    if (!raw) {
        return null;
    }

    try {
        const user = JSON.parse(raw) as AuthUser;

        if (!user?.id || !user.email) {
            return null;
        }

        return user;
    } catch {
        return null;
    }
}

export function saveSession(token: string, user: AuthUser) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}

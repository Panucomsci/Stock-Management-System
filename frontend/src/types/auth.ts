export interface AuthUser {
    id: string;
    employeeCode: string;
    name: string;
    email: string;
    role: "ADMIN" | "STAFF";
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginData {
    accessToken: string;
    tokenType: string;
    expiresIn: number;
    user: AuthUser;
}

export interface LoginApiResponse {
    success: boolean;
    message: string;
    data: LoginData;
}
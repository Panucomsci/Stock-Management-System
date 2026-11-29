export interface AuthUser {
    id: string;
    employeeCode: string;
    name: string;
    email: string;
    role: "ADMIN" | "STAFF";
}
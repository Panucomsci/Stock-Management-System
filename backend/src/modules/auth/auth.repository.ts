import { pool } from "../../config/database.js";
import type { RowDataPacket } from "mysql2/promise";

export interface UserRow extends RowDataPacket {
    id: string;
    employeeCode: string;
    name: string;
    email: string;
    passwordHash: string;
    role: "ADMIN" | "STAFF";
}

export async function getByEmail(email: string) {
    const [rows] = await pool.execute<UserRow[]>(
        `SELECT
            id,
            employeeCode,
            name,
            email,
            passwordHash,
            role
         FROM users
         WHERE email = ?
         LIMIT 1`,
        [email]
    );

    return rows[0] ?? null;
}

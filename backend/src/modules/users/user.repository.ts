import { pool } from "../../config/database.js";
import type { RowDataPacket } from "mysql2";

export interface UserRow extends RowDataPacket {
    id: string;
    employeeCode: string;
    name: string;
    email: string;
    role: "ADMIN" | "STAFF";
    departmentId: number | null;
    positionId: number | null;
    createdAt: Date;
    updatedAt: Date;
}

const userRepository = {
    getById: async (id: string): Promise<UserRow | null> => {
        const [rows] = await pool.execute<UserRow[]>(
            `SELECT
                id,
                employeeCode,
                name,
                email,
                role,
                departmentId,
                positionId,
                createdAt,
                updatedAt
            FROM users
            WHERE id = ?
            LIMIT 1`,
            [id]
        );

        return rows[0] ?? null;
    },
};

export default userRepository;

import { pool } from "../../config/database.js";
import type { ProvinceRow } from "../../types/provice.js";

export async function getProvinces(): Promise<ProvinceRow[]> {
    const [rows] = await pool.query(
        `SELECT id, nameTh, nameEn, isActive, createdAt, updatedAt
         FROM provinces
         WHERE isActive = TRUE
         ORDER BY nameTh ASC`
    );

    return rows as ProvinceRow[];
}
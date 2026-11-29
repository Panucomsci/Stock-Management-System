
import { pool } from "../../../config/database.js";
import type { CarBrandRow, CarModelRow } from "../../../types/car.js";

export async function getBrands(): Promise<CarBrandRow[]> {
    const [rows] = await pool.query(
        `SELECT id, name, isActive, createdAt, updatedAt
         FROM car_brands
         WHERE isActive = TRUE
         ORDER BY name ASC`
    );

    return rows as CarBrandRow[];
}

export async function getModels(brandId?: number): Promise<CarModelRow[]> {
    const [rows] = await pool.query(
        `SELECT
            m.id,
            m.brandId,
            b.name AS brandName,
            m.name,
            m.isActive,
            m.createdAt,
            m.updatedAt
         FROM car_models m
         INNER JOIN car_brands b ON b.id = m.brandId
         WHERE m.isActive = TRUE
         AND b.isActive = TRUE
         AND (? IS NULL OR m.brandId = ?)
         ORDER BY b.name ASC, m.name ASC`,
        [brandId ?? null, brandId ?? null]
    );

    return rows as CarModelRow[];
}

export async function createBrand(name: string): Promise<number> {
    const [result] = await pool.query(`INSERT INTO car_brands (name) VALUES (?)`, [name]);

    return (result as { insertId: number }).insertId;
}

export async function createModel(name: string, brandId: number): Promise<number> {
    const [result] = await pool.query(`INSERT INTO car_models (name, brandId) VALUES (?, ?)`, [name, brandId]);

    return (result as { insertId: number }).insertId;
}

export async function updateBrand(
    id: number,
    name: string
): Promise<void> {
    await pool.query(`UPDATE car_brands SET name = ? WHERE id = ?`, [name, id]);
}

export async function updateModel(
    id: number,
    name: string,
    brandId: number
): Promise<void> {
    await pool.query(
        `UPDATE car_models
         SET name = ?, brandId = ?
         WHERE id = ?`,
        [name, brandId, id]
    );
}

export async function deleteBrand(id: number): Promise<void> {
    await pool.query(`UPDATE car_brands SET isActive = FALSE WHERE id = ?`, [id]);
}

export async function deleteModel(id: number): Promise<void> {
    await pool.query(`UPDATE car_models SET isActive = FALSE WHERE id = ?`, [id]);
}

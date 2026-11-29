import { pool } from "../../config/database.js";
import type { PoolConnection, RowDataPacket, ResultSetHeader } from "mysql2/promise";
import type { CreateCarInput, UpdateCarInput, CarRow } from "../../types/car.js";

interface CarIdRow extends RowDataPacket {
    id: string;
}

export async function getAll() {
    const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT
            c.*,
            m.name AS model,
            m.brandId,
            b.name AS brand,
            p.nameTh AS provinceName,
            u.name AS createdByName
         FROM cars c
         INNER JOIN car_models m ON c.modelId = m.id
         INNER JOIN car_brands b ON m.brandId = b.id
         INNER JOIN provinces p ON c.provinceId = p.id
         LEFT JOIN users u ON c.createdById = u.id
         WHERE c.deletedAt IS NULL
         ORDER BY c.createdAt DESC`
    );

    return rows;
}

export async function getById(id: string, connection?: PoolConnection) {
    const db = connection ?? pool;

    const [rows] = await db.execute<RowDataPacket[]>(
        `SELECT
            c.*,
            m.name AS model,
            m.brandId,
            b.name AS brand,
            p.nameTh AS provinceName
         FROM cars c
         INNER JOIN car_models m ON c.modelId = m.id
         INNER JOIN car_brands b ON m.brandId = b.id
         INNER JOIN provinces p ON c.provinceId = p.id
         WHERE c.id = ?
         AND c.deletedAt IS NULL
         ${connection ? "FOR UPDATE" : ""}`,
        [id]
    );

    return rows;
}

export async function getByLicensePlate(licensePlate: string, provinceId: number, connection?: PoolConnection) {
    const db = connection ?? pool;

    const [rows] = await db.execute<CarIdRow[]>(
        `SELECT id
         FROM cars
         WHERE licensePlate = ?
         AND provinceId = ?`,
        [licensePlate, provinceId]
    );

    return rows;
}

export async function create(data: CreateCarInput, connection?: PoolConnection) {
    const db = connection ?? pool;

    const [result] = await db.execute<ResultSetHeader>(
        `INSERT INTO cars (
            id,
            licensePlate,
            provinceId,
            modelId,
            brand,
            model,
            note,
            createdById,
            updatedById,
            updatedAt
        )
        SELECT
            ?,
            ?,
            ?,
            m.id,
            b.name,
            m.name,
            ?,
            ?,
            ?,
            CURRENT_TIMESTAMP(3)
        FROM car_models m
        INNER JOIN car_brands b ON b.id = m.brandId
        WHERE m.id = ?
        AND m.isActive = TRUE
        AND b.isActive = TRUE`,
        [
            data.id,
            data.licensePlate,
            data.provinceId,
            data.note ?? null,
            data.userId,
            data.userId,
            data.modelId,
        ]
    );

    return result;
}

export async function update(id: string, data: UpdateCarInput, connection?: PoolConnection) {
    const db = connection ?? pool;

    const [result] = await db.execute<ResultSetHeader>(
        `UPDATE cars c
         INNER JOIN car_models m ON m.id = ?
         INNER JOIN car_brands b ON b.id = m.brandId
         SET
            c.licensePlate = ?,
            c.provinceId = ?,
            c.modelId = m.id,
            c.brand = b.name,
            c.model = m.name,
            c.note = ?,
            c.updatedById = ?,
            c.updatedAt = CURRENT_TIMESTAMP(3)
         WHERE c.id = ?
         AND c.deletedAt IS NULL
         AND m.isActive = TRUE
         AND b.isActive = TRUE`,
        [
            data.modelId,
            data.licensePlate,
            data.provinceId,
            data.note ?? null,
            data.userId,
            id,
        ]
    );

    return result;
}

export async function softDelete(id: string, userId: string, connection?: PoolConnection) {
    const db = connection ?? pool;

    const [result] = await db.execute<ResultSetHeader>(
        `UPDATE cars
         SET
            deletedAt = CURRENT_TIMESTAMP(3),
            updatedAt = CURRENT_TIMESTAMP(3),
            updatedById = ?
         WHERE id = ?
         AND deletedAt IS NULL`,
        [userId, id]
    );

    return result;
}

export async function isModelActive(modelId: number, connection?: PoolConnection): Promise<boolean> {
    const db = connection ?? pool;

    const [rows] = await db.execute<RowDataPacket[]>(
        `SELECT m.id
         FROM car_models m
         INNER JOIN car_brands b ON b.id = m.brandId
         WHERE m.id = ?
         AND m.isActive = TRUE
         AND b.isActive = TRUE`,
        [modelId]
    );

    return rows.length > 0;
}
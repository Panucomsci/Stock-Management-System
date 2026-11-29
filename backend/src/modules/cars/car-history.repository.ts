import { pool } from "../../config/database.js";
import type { PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type { CreateCarHistoryInput } from "../../types/car.js";

export async function create(data: CreateCarHistoryInput, connection?: PoolConnection) {
    const db = connection ?? pool;

    const [result] = await db.execute<ResultSetHeader>(
        `INSERT INTO car_histories (
            id,
            carId,
            action,
            oldData,
            newData,
            performedById,
            performedBySnapshot
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            data.id,
            data.carId,
            data.action,
            data.oldData === null ? null : JSON.stringify(data.oldData),
            data.newData === null ? null : JSON.stringify(data.newData),
            data.performedById,
            JSON.stringify(data.performedBySnapshot),
        ]
    );

    return result;
}

export async function getByCarId(carId: string) {
    const [rows] = await pool.execute<RowDataPacket[]>(
        `SELECT *
         FROM car_histories
         WHERE carId = ?
         ORDER BY createdAt DESC`,
        [carId]
    );

    return rows;
}
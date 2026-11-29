import { randomUUID } from "node:crypto";
import type { PoolConnection } from "mysql2/promise";

import * as carHistoryRepository from "./car-history.repository.js";

import type { CreateCarHistoryInput, CreateCarHistoryServiceInput } from "../../types/car.js";

export async function createCarHistory(input: CreateCarHistoryServiceInput, connection?: PoolConnection) {
    const data: CreateCarHistoryInput = {
        id: randomUUID(),
        ...input,
    };

    return await carHistoryRepository.create(data, connection);
}

export async function getCarHistoryByCarId(carId: string) {
    return await carHistoryRepository.getByCarId(carId);
}
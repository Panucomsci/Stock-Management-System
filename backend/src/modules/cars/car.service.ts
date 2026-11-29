import { randomUUID } from "node:crypto";

import { pool } from "../../config/database.js";

import * as carRepository from "./car.repository.js";
import * as carHistoryService from "./car-history.service.js";

import { CarSchema } from "./car.schema.js";

import type { CreateCarInput, UpdateCarInput } from "../../types/car.js";
import userRepository from "../users/user.repository.js";

export async function getAllCars() {
    return await carRepository.getAll();
}

export async function getCarById(id: string) {
    const cars = await carRepository.getById(id);
    const car = cars[0];

    if (!car) {
        throw new Error("Car not found");
    }

    return car;
}

export async function createCar(input: unknown, userId: string) {
    const result = CarSchema.safeParse(input);

    if (!result.success) {
        throw new Error(result.error.issues.map((issue) => issue.message).join(", "));
    }

    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const existingCars = await carRepository.getByLicensePlate(
            result.data.licensePlate,
            result.data.provinceId,
            connection
        );

        if (existingCars.length > 0) {
            throw new Error("License plate already exists");
        }

        const data: CreateCarInput = {
            id: randomUUID(),
            ...result.data,
            userId,
        };

        const user = await userRepository.getById(userId);

        if (!user) {
            throw new Error("User not found");
        }

        const createResult = await carRepository.create(data, connection);

        if (createResult.affectedRows !== 1) {
            throw new Error("Invalid or inactive car model");
        }

        const createdCars = await carRepository.getById(data.id, connection);
        const newCar = createdCars[0];

        if (!newCar) {
            throw new Error("Failed to retrieve created car");
        }

        await carHistoryService.createCarHistory(
            {
                carId: data.id,
                action: "CREATE",
                oldData: null,
                newData: {
                    id: data.id,
                    licensePlate: data.licensePlate,
                    provinceId: data.provinceId,
                    provinceName: newCar.provinceName,
                    modelId: data.modelId,
                    brandId: newCar.brandId,
                    brand: newCar.brand,
                    model: newCar.model,
                    note: data.note ?? null,
                },
                performedById: userId,
                performedBySnapshot: {
                    id: user.id,
                    name: user.name,
                    employeeCode: user.employeeCode,
                    role: user.role,
                },
            },
            connection
        );

        await connection.commit();

        return newCar;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

export async function updateCar(id: string, input: unknown, userId: string) {
    const result = CarSchema.safeParse(input);

    if (!result.success) {
        throw new Error(result.error.issues.map((issue) => issue.message).join(", "));
    }

    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const cars = await carRepository.getById(id, connection);
        const oldCar = cars[0];

        if (!oldCar) {
            throw new Error("Car not found");
        }

        const user = await userRepository.getById(userId);

        if (!user) {
            throw new Error("User not found");
        }

        const isModelActive = await carRepository.isModelActive(
            result.data.modelId,
            connection
        );

        if (!isModelActive) {
            throw new Error("Invalid or inactive car model");
        }

        const existingCars = await carRepository.getByLicensePlate(result.data.licensePlate, result.data.provinceId, connection);

        const duplicateCar = existingCars.find((car) => car.id !== id);

        if (duplicateCar) {
            throw new Error("License plate already exists");
        }

        const data: UpdateCarInput = {
            ...result.data,
            userId,
        };

        await carRepository.update(id, data, connection);

        const updatedCars = await carRepository.getById(id, connection);
        const newCar = updatedCars[0];

        if (!newCar) {
            throw new Error("Failed to retrieve updated car");
        }

        await carHistoryService.createCarHistory(
            {
                carId: id,
                action: "UPDATE",
                oldData: { ...oldCar },
                newData: {
                    id,
                    licensePlate: data.licensePlate,
                    provinceId: data.provinceId,
                    provinceName: newCar.provinceName,
                    modelId: data.modelId,
                    brandId: newCar.brandId,
                    brand: newCar.brand,
                    model: newCar.model,
                    note: data.note ?? null,
                },
                performedById: userId,
                performedBySnapshot: {
                    id: user.id,
                    name: user.name,
                    employeeCode: user.employeeCode,
                    role: user.role,
                },
            },
            connection
        );

        await connection.commit();

        return newCar;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

export async function deleteCar(id: string, userId: string) {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const cars = await carRepository.getById(id, connection);
        const oldCar = cars[0];

        if (!oldCar) {
            throw new Error("Car not found");
        }

        const user = await userRepository.getById(userId);

        if (!user) {
            throw new Error("User not found");
        }

        const result = await carRepository.softDelete(id, userId, connection);

        if (result.affectedRows !== 1) {
            throw new Error("Failed to delete car");
        }

        await carHistoryService.createCarHistory(
            {
                carId: id,
                action: "DELETE",
                oldData: { ...oldCar },
                newData: null,
                performedById: userId,
                performedBySnapshot: {
                    id: user.id,
                    name: user.name,
                    employeeCode: user.employeeCode,
                    role: user.role,
                },
            },
            connection
        );

        await connection.commit();

        return result;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

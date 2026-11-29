import type { Request, Response, NextFunction } from "express";
import * as carService from "./car.service.js";

// GET /api/cars
export async function getAllCars(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const cars = await carService.getAllCars();

        res.status(200).json({
            success: true,
            data: cars,
        });
    } catch (error) {
        next(error);
    }
}

// GET /api/cars/:id
export async function getCarById(req: Request, res: Response, next: NextFunction) {
    try {
        const id = req.params.id;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid car ID",
            });
            return;
        }

        const car = await carService.getCarById(id);

        res.status(200).json({
            success: true,
            data: car,
        });
    } catch (error) {
        next(error);
    }
}

// POST /api/cars
export async function createCar(req: Request, res: Response, next: NextFunction) {
    try {
        const userId = req.user!.id;
        const result = await carService.createCar(
            req.body,
            userId
        );

        res.status(201).json({
            success: true,
            message: "Car created successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
}

// PUT /api/cars/:id
export async function updateCar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const id = req.params.id;
        const userId = req.user!.id;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid car ID",
            });
            return;
        }

        const result = await carService.updateCar(
            id,
            req.body,
            userId
        );

        res.status(200).json({
            success: true,
            message: "Car updated successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
}

// DELETE /api/cars/:id
export async function deleteCar(req: Request, res: Response, next: NextFunction) {
    try {
        const id = req.params.id;
        const userId = req.user!.id;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid car ID",
            });
            return;
        }

        const result = await carService.deleteCar(
            id,
            userId
        );

        res.status(200).json({
            success: true,
            message: "Car deleted successfully",
            data: result,
        });
    } catch (error) {
        next(error);
    }
}

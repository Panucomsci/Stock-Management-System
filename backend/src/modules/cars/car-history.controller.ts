import type { Request, Response, NextFunction } from "express";

import * as carHistoryService from "./car-history.service.js";

export async function getCarHistoryByCarId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const id = req.params.id;

        if (typeof id !== "string") {
            res.status(400).json({
                success: false,
                message: "Invalid car ID",
            });
            return;
        }

        const history = await carHistoryService.getCarHistoryByCarId(id);

        res.status(200).json({
            success: true,
            message: "Car history retrieved successfully",
            data: history,
        });
    } catch (error) {
        next(error);
    }
}

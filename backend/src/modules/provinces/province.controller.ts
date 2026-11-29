import type { Request, Response, NextFunction } from "express";
import * as provinceService from "./province.service.js";

// GET /api/provinces
export async function getProvinces(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const provinces = await provinceService.getProvinces();

        res.status(200).json({
            success: true,
            data: provinces,
        });
    } catch (error) {
        next(error);
    }
}
import type { Request, Response, NextFunction } from "express";
import { LoginSchema } from "./auth.schema.js";
import * as authService from "./auth.service.js";

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const validation = LoginSchema.safeParse(req.body);

        if (!validation.success) {
            res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.flatten().fieldErrors,
            });
            return;
        }

        const result = await authService.login(validation.data);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        });
    } catch (error) {
        if (error instanceof Error && error.message === "Invalid email or password") {
            res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
            return;
        }

        next(error);
    }
}


import type { Request, Response, NextFunction } from "express";
import * as carCatalogService from "./catalog.service.js";
import { CarCatalogSchema, CreateModelSchema, UpdateModelSchema, GetModelsQuerySchema } from "./catalog.schema.js";

// GET /api/car-catalog/brands
export async function getBrands(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const brands = await carCatalogService.getBrands();

        res.status(200).json({
            success: true,
            data: brands,
        });
    } catch (error) {
        next(error);
    }
}

// GET /api/car-catalog/models
export async function getModels(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const validation = GetModelsQuerySchema.safeParse(req.query);

        if (!validation.success) {
            res.status(400).json({
                success: false,
                message: "Invalid query parameters",
                errors: validation.error.flatten(),
            });
            return;
        }

        const models = await carCatalogService.getModels(
            validation.data.brandId
        );

        res.json({
            success: true,
            data: models,
        });
    } catch (error) {
        next(error);
    }
}

// POST /api/car-catalog/brands
export async function createBrand(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const validation = CarCatalogSchema.safeParse(req.body);

        if (!validation.success) {
            res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.flatten().fieldErrors,
            });
            return;
        }

        const id = await carCatalogService.createBrand(
            validation.data.name
        );

        res.status(201).json({
            success: true,
            message: "Brand created successfully",
            data: { id },
        });
    } catch (error) {
        next(error);
    }
}

// POST /api/car-catalog/models
export async function createModel(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const validation = CreateModelSchema.safeParse(req.body);

        if (!validation.success) {
            res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.flatten(),
            });
            return;
        }

        const { name, brandId } = validation.data;

        const id = await carCatalogService.createModel(name, brandId);

        res.status(201).json({
            success: true,
            data: { id },
        });
    } catch (error) {
        next(error);
    }
}

// PUT /api/car-catalog/brands/:id
export async function updateBrand(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({
                success: false,
                message: "Invalid brand ID",
            });
            return;
        }

        const validation = CarCatalogSchema.safeParse(req.body);

        if (!validation.success) {
            res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.flatten().fieldErrors,
            });
            return;
        }

        await carCatalogService.updateBrand(id, validation.data.name);

        res.status(200).json({
            success: true,
            message: "Brand updated successfully",
        });
    } catch (error) {
        next(error);
    }
}

// PUT /api/car-catalog/models/:id
export async function updateModel(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({
                success: false,
                message: "Invalid model ID",
            });
            return;
        }

        const validation = UpdateModelSchema.safeParse(req.body);

        if (!validation.success) {
            res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.flatten(),
            });
            return;
        }

        const { name, brandId } = validation.data;

        await carCatalogService.updateModel(id, name, brandId);

        res.json({
            success: true,
            message: "Model updated successfully",
        });
    } catch (error) {
        next(error);
    }
}

// DELETE /api/car-catalog/brands/:id
export async function deleteBrand(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({
                success: false,
                message: "Invalid brand ID",
            });
            return;
        }

        await carCatalogService.deleteBrand(id);

        res.status(200).json({
            success: true,
            message: "Brand deleted successfully",
        });
    } catch (error) {
        next(error);
    }
}

// DELETE /api/car-catalog/models/:id
export async function deleteModel(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({
                success: false,
                message: "Invalid model ID",
            });
            return;
        }

        await carCatalogService.deleteModel(id);

        res.status(200).json({
            success: true,
            message: "Model deleted successfully",
        });
    } catch (error) {
        next(error);
    }
}

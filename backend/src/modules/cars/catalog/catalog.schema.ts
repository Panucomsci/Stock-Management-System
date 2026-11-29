import * as z from "zod";

export const CarCatalogSchema = z.object({
    name: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100, { message: "Name must be at most 100 characters" }),
});

export const CreateModelSchema = z.object({
    name: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100, { message: "Name must be at most 100 characters" }),
    brandId: z.number().int().positive({ message: "Invalid brand ID" }),
});

export const UpdateModelSchema = CreateModelSchema;

export const GetModelsQuerySchema = z.object({
    brandId: z.coerce.number().int().positive().optional(),
});

export type CarCatalogInput = z.infer<typeof CarCatalogSchema>;
export type CreateModelInput = z.infer<typeof CreateModelSchema>;
export type UpdateModelInput = z.infer<typeof UpdateModelSchema>;
export type GetModelsQuery = z.infer<typeof GetModelsQuerySchema>;

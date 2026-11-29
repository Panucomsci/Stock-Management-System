import * as z from "zod";

export const CarSchema = z.object({
    licensePlate: z.string().trim().min(2, { message: "License plate is required" }).max(30, { message: "License plate must be at most 30 characters" }),
    provinceId: z.number().int().positive({ message: "Invalid province ID" }),
    modelId: z.number().int().positive({ message: "Invalid model ID" }),
    note: z.string().nullable().optional(),
});

export type CarInput = z.infer<typeof CarSchema>;
export interface CreateCarInput {
    id: string;
    licensePlate: string;
    provinceId: number;
    modelId: number;
    note?: string | null | undefined;
    userId: string;
}

export interface UpdateCarInput {
    licensePlate: string;
    provinceId: number;
    modelId: number;
    note?: string | null | undefined;
    userId: string;
}

export type CarHistoryAction = "CREATE" | "UPDATE" | "DELETE";

export interface CreateCarHistoryInput {
    id: string;
    carId: string;
    action: CarHistoryAction;
    oldData: Record<string, unknown> | null;
    newData: Record<string, unknown> | null;
    performedById: string;
    performedBySnapshot: Record<string, unknown>;
}

export type CreateCarHistoryServiceInput = Omit<CreateCarHistoryInput, "id">;

export interface CarBrandRow {
    id: number;
    name: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CarModelRow {
    id: number;
    brandId: number;
    brandName: string;
    name: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CarRow {
    id: string;
    licensePlate: string;
    provinceId: number;
    provinceName?: string;
    modelId: number;
    model: string;
    brandId: number;
    brand: string;
    note: string | null;
    createdById: string;
    updatedById: string;
    createdByName?: string;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}

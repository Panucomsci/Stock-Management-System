export interface Car {
    id: string;
    licensePlate: string;
    provinceId: number;
    provinceName: string;
    modelId: number;
    brandId: number;
    brand: string;
    model: string;
    note: string | null;
    createdById: string;
    createdByName: string | null;
    updatedById: string;
    deletedAt: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface CarInput {
    licensePlate: string;
    provinceId: number;
    modelId: number;
    note?: string | null;
}

export interface PerformedBySnapshot {
    id: string;
    name: string;
    employeeCode: string;
    role: "ADMIN" | "STAFF";
}

export interface CarHistory {
    id: string;
    carId: string;
    action: "CREATE" | "UPDATE" | "DELETE";
    oldData: Record<string, unknown> | null;
    newData: Record<string, unknown> | null;
    performedById: string;
    performedBySnapshot: PerformedBySnapshot | null;
    createdAt: string;
}

export type CarForm = {
    licensePlate: string;
    provinceId: number | "";
    brandId: number | "";
    modelId: number | "";
    note: string;
};
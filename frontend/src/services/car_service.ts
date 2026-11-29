import type { Car, CarHistory, CarInput } from "@/types/car";
import api from "./api";

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

function readObject(value: unknown): Record<string, unknown> | null {
    if (value == null) {
        return null;
    }

    if (typeof value === "string") {
        try {
            return readObject(JSON.parse(value));
        } catch {
            return null;
        }
    }

    if (typeof value === "object" && !Array.isArray(value)) {
        return value as Record<string, unknown>;
    }

    return null;
}

const carService = {
    async list() {
        const response = await api.get<ApiResponse<Car[]>>("/api/cars");
        return response.data.data ?? [];
    },

    async getById(id: string) {
        const response = await api.get<ApiResponse<Car>>(`/api/cars/${id}`);
        return response.data.data;
    },

    async create(input: CarInput) {
        const response = await api.post<ApiResponse<Car>>("/api/cars", input);
        return response.data.data;
    },

    async update(id: string, input: CarInput) {
        const response = await api.put<ApiResponse<Car>>(`/api/cars/${id}`, input);
        return response.data.data;
    },

    async remove(id: string) {
        await api.delete(`/api/cars/${id}`);
    },

    async history(id: string) {
        const response = await api.get<ApiResponse<CarHistory[]>>(`/api/cars/${id}/history`);
        const rows = response.data.data ?? [];

        return rows.map((row) => ({
            ...row,
            oldData: readObject(row.oldData),
            newData: readObject(row.newData),
        }));
    },
};

export default carService;

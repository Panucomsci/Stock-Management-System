import type { CarBrand, CarModel } from "@/types/catalog";
import api from "./api";

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

const catalogService = {
    async getBrands() {
        const response = await api.get<ApiResponse<CarBrand[]>>("/api/catalog/brands");
        return response.data.data ?? [];
    },

    async getModels(brandId?: number) {
        const response = await api.get<ApiResponse<CarModel[]>>("/api/catalog/models",
            { params: brandId ? { brandId } : undefined }
        );

        return response.data.data ?? [];
    },

    async createBrand(name: string) {
        const response = await api.post<ApiResponse<CarBrand>>("/api/catalog/brands",
            { name }
        );
        return response.data.data;
    },

    async updateBrand(id: number, name: string) {
        const response = await api.put<ApiResponse<CarBrand>>(`/api/catalog/brands/${id}`,
            { name }
        );
        return response.data.data;
    },

    async deleteBrand(id: number) {
        await api.delete(`/api/catalog/brands/${id}`);
    },

    async createModel(name: string, brandId: number) {
        const response = await api.post<ApiResponse<CarModel>>("/api/catalog/models",
            { name, brandId }
        );
        return response.data.data;
    },

    async updateModel(id: number, name: string, brandId: number) {
        const response = await api.put<ApiResponse<CarModel>>(`/api/catalog/models/${id}`,
            { name, brandId }
        );
        return response.data.data;
    },

    async deleteModel(id: number) {
        await api.delete(`/api/catalog/models/${id}`);
    },
};

export default catalogService;

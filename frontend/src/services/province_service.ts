import type { Province } from "@/types/province";
import api from "./api";

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

const provinceService = {
    async getProvinces() {
        const response = await api.get<ApiResponse<Province[]>>("/api/provinces");
        return response.data.data ?? [];
    },
};

export default provinceService;

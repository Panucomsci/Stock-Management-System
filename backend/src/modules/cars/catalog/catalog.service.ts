import * as carCatalogRepository from "./catalog.repository.js";

export async function getBrands() {
    return carCatalogRepository.getBrands();
}

export async function getModels(brandId?: number) {
    return carCatalogRepository.getModels(brandId);
}

export async function createBrand(name: string) {
    return carCatalogRepository.createBrand(name.trim());
}

export async function createModel(name: string, brandId: number) {
    return carCatalogRepository.createModel(name.trim(), brandId);
}

export async function updateBrand(id: number, name: string) {
    return carCatalogRepository.updateBrand(id, name.trim());
}

export async function updateModel(id: number, name: string, brandId: number) {
    return carCatalogRepository.updateModel(id, name.trim(), brandId);
}

export async function deleteBrand(id: number) {
    return carCatalogRepository.deleteBrand(id);
}

export async function deleteModel(id: number) {
    return carCatalogRepository.deleteModel(id);
}

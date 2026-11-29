import * as provinceRepository from "./province.repository.js";

export async function getProvinces() {
    return provinceRepository.getProvinces();
}

import { useCallback, useEffect, useState } from "react";

import catalogService from "@/services/catalog_service";
import { getApiMessage } from "@/services/api";
import type { CarBrand, CarModel } from "@/types/catalog";

export function useCatalogs() {
    const [brands, setBrands] = useState<CarBrand[]>([]);
    const [models, setModels] = useState<CarModel[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        let cancelled = false;

        Promise.all([
            catalogService.getBrands(),
            catalogService.getModels(),
        ])
            .then(([brandData, modelData]) => {
                if (cancelled) return;

                setBrands(brandData);
                setModels(modelData);
            })
            .catch((err) => {
                if (cancelled) return;

                setLoadError(
                    getApiMessage(err, "Cannot load catalog data.")
                );
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const reload = useCallback(async () => {
        try {
            setLoading(true);
            setLoadError("");

            const [brandData, modelData] = await Promise.all([
                catalogService.getBrands(),
                catalogService.getModels(),
            ]);

            // console.log("Catalogs:", {
            //     brands: brandData,
            //     models: modelData,
            // });

            setBrands(brandData);
            setModels(modelData);
        } catch (err) {
            setLoadError(
                getApiMessage(err, "Cannot load catalog data.")
            );
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const createBrand = useCallback(async (name: string) => {
        await catalogService.createBrand(name);
        setBrands(await catalogService.getBrands());
    }, []);

    const updateBrand = useCallback(async (id: number, name: string) => {
        await catalogService.updateBrand(id, name);
        setBrands(await catalogService.getBrands());
    }, []);

    const deleteBrand = useCallback(async (id: number) => {
        await catalogService.deleteBrand(id);
        setBrands(await catalogService.getBrands());
    }, []);

    const reloadBrands = useCallback(async () => {
        setBrands(await catalogService.getBrands());
    }, []);

    const createModel = useCallback(
        async (name: string, brandId?: number) => {
            if (brandId === undefined) {
                throw new Error("Please select a brand.");
            }

            await catalogService.createModel(name, brandId);
            setModels(await catalogService.getModels());
        },
        []
    );

    const updateModel = useCallback(
        async (id: number, name: string, brandId?: number) => {
            if (brandId === undefined) {
                throw new Error("Please select a brand.");
            }

            await catalogService.updateModel(id, name, brandId);
            setModels(await catalogService.getModels());
        },
        []
    );

    const deleteModel = useCallback(async (id: number) => {
        await catalogService.deleteModel(id);
        setModels(await catalogService.getModels());
    }, []);

    const reloadModels = useCallback(async () => {
        setModels(await catalogService.getModels());
    }, []);

    return {
        brands,
        models,
        loading,
        loadError,
        reload,
        createBrand,
        updateBrand,
        deleteBrand,
        reloadBrands,
        createModel,
        updateModel,
        deleteModel,
        reloadModels,
    };
}

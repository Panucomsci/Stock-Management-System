import { useCatalogs } from "@/hooks/useCatalogs";
import { CatalogSection } from "@/components/catalog_section";

export default function SettingPage() {
    const {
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
    } = useCatalogs();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Settings
                </h1>
            </div>

            {loadError && (
                <div className="flex items-center justify-between rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                    {loadError}

                    <button
                        type="button"
                        onClick={reload}
                        className="font-medium underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <CatalogSection
                    title="Brand Management"
                    items={brands}
                    loading={loading}
                    onCreate={createBrand}
                    onUpdate={updateBrand}
                    onDelete={deleteBrand}
                    onReload={reloadBrands}
                />

                <CatalogSection
                    title="Model Management"
                    items={models}
                    brands={brands}
                    loading={loading}
                    onCreate={createModel}
                    onUpdate={updateModel}
                    onDelete={deleteModel}
                    onReload={reloadModels}
                />
            </div>
        </div>
    );
}

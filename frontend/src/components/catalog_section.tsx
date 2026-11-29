
import { useState } from "react";
import type {
    CarBrand,
    CarModel,
    CatalogSectionProps,
} from "@/types/catalog";
import { Pencil, Plus, RefreshCw, Save, Trash2, X } from "lucide-react";
import { getApiMessage } from "@/services/api";

export function CatalogSection({
    title,
    items,
    brands,
    loading,
    onCreate,
    onUpdate,
    onDelete,
    onReload,
}: CatalogSectionProps) {
    const isModelSection = brands !== undefined;

    const [name, setName] = useState("");
    const [brandId, setBrandId] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const value = name.trim();

        if (!value) {
            setError("Please enter a name.");
            return;
        }

        if (isModelSection && !brandId) {
            setError("Please select a brand.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            const selectedBrandId = brandId ? Number(brandId) : undefined;

            if (editingId !== null) {
                await onUpdate(editingId, value, selectedBrandId);
            } else {
                await onCreate(value, selectedBrandId);
            }

            handleCancel();
        } catch (err) {
            setError(getApiMessage(err, "Something went wrong."));
        } finally {
            setSaving(false);
        }
    }

    function handleEdit(item: CarBrand | CarModel) {
        setEditingId(item.id);
        setName(item.name);
        setBrandId("brandId" in item ? String(item.brandId) : "");
        setError("");
    }

    function handleCancel() {
        setEditingId(null);
        setName("");
        setBrandId("");
        setError("");
    }

    async function handleDelete(item: CarBrand | CarModel) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.name}"?`
        );

        if (!confirmed) return;

        try {
            setError("");
            await onDelete(item.id);
        } catch (err) {
            setError(getApiMessage(err, "Cannot delete this item."));
        }
    }

    return (
        <section className="rounded-xl border bg-white shadow-sm">
            <div className="flex items-center justify-between border-b px-5 py-4">
                <div>
                    <h2 className="font-semibold text-slate-800">
                        {title}
                    </h2>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    {items.length} items
                </span>
            </div>

            <div className="p-5">
                <form onSubmit={handleSubmit} className="mb-5">
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        {editingId !== null ? "Edit name" : "New name"}
                    </label>

                    <div className="flex flex-col gap-2">
                        {isModelSection && (
                            <select
                                value={brandId}
                                onChange={(e) => setBrandId(e.target.value)}
                                disabled={saving || loading}
                                required
                                className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            >
                                <option value="">Select brand</option>
                                {brands.map((brand) => (
                                    <option key={brand.id} value={brand.id}>
                                        {brand.name}
                                    </option>
                                ))}
                            </select>
                        )}

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder={`Enter ${title.toLowerCase()} name`}
                                maxLength={100}
                                disabled={saving}
                                className="h-10 flex-1 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            <button
                                type="submit"
                                disabled={saving || (isModelSection && brands.length === 0)}
                                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {editingId !== null ? (
                                    <>
                                        <Save size={16} />
                                        Update
                                    </>
                                ) : (
                                    <>
                                        <Plus size={16} />
                                        Add
                                    </>
                                )}
                            </button>

                            {editingId !== null && (
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    disabled={saving}
                                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm text-slate-600 hover:bg-slate-50"
                                >
                                    <X size={16} />
                                    Cancel
                                </button>
                            )}
                        </div>
                    </div>
                </form>

                {error && (
                    <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-slate-700">
                        List
                    </h3>

                    <button
                        type="button"
                        onClick={onReload}
                        disabled={loading}
                        className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 disabled:opacity-50"
                    >
                        <RefreshCw size={14} />
                        Refresh
                    </button>
                </div>

                <div className="overflow-x-auto rounded-lg border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-600">
                            <tr>
                                {isModelSection && (
                                    <th className="px-4 py-3 font-medium">
                                        Brand
                                    </th>
                                )}
                                <th className="px-4 py-3 font-medium">Name</th>
                                <th className="px-4 py-3 text-right font-medium">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={isModelSection ? 3 : 2}
                                        className="px-4 py-8 text-center text-slate-500"
                                    >
                                        Loading...
                                    </td>
                                </tr>
                            ) : items.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={isModelSection ? 3 : 2}
                                        className="px-4 py-8 text-center text-slate-400"
                                    >
                                        No data available
                                    </td>
                                </tr>
                            ) : (
                                items.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50">
                                        {isModelSection && (
                                            <td className="px-4 py-3 text-slate-500">
                                                {"brandName" in item
                                                    ? item.brandName
                                                    : "-"}
                                            </td>
                                        )}

                                        <td className="px-4 py-3 font-medium text-slate-700">
                                            {item.name}
                                        </td>

                                        <td className="px-4 py-3">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleEdit(item)}
                                                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                                    title="Edit"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(item)}
                                                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}

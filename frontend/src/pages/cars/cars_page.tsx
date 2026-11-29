import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { getApiMessage } from "@/services/api";
import carService from "@/services/car_service";
import provinceService from "@/services/province_service";
import type { Province } from "@/types/province";
import type { Car, CarForm, CarHistory } from "@/types/car";
import { useCatalogs } from "@/hooks/useCatalogs";
import { formatTime, snapshotText, toInput, validateForm } from "@/lib/utils";

const emptyForm: CarForm = {
    licensePlate: "",
    provinceId: "",
    brandId: "",
    modelId: "",
    note: "",
};

export default function CarsPage() {
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);
    const [listError, setListError] = useState("");
    const [query, setQuery] = useState("");

    const [provinces, setProvinces] = useState<Province[]>([]);
    const [provinceLoading, setProvinceLoading] = useState(true);
    const [provinceError, setProvinceError] = useState("");

    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<CarForm | null>(null);
    const [formError, setFormError] = useState("");
    const [saving, setSaving] = useState(false);

    const [historyCar, setHistoryCar] = useState<Car | null>(null);
    const [history, setHistory] = useState<CarHistory[]>([]);
    const [historyLoading, setHistoryLoading] = useState(false);
    const [historyError, setHistoryError] = useState("");

    const {
        brands,
        models,
        loading: catalogLoading,
        loadError: catalogError,
    } = useCatalogs();

    // console.log(brands, models);

    async function loadCars() {
        setListError("");

        try {
            const rows = await carService.list();
            // console.log(JSON.stringify(rows));
            
            setCars(rows);
        } catch (error) {
            setListError(getApiMessage(error, "Could not load cars."));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let ignore = false;

        carService
            .list()
            .then((rows) => {
                if (!ignore) {
                    setCars(rows);
                    setLoading(false);
                }
            })
            .catch((error: unknown) => {
                if (!ignore) {
                    setListError(getApiMessage(error, "Could not load cars."));
                    setLoading(false);
                }
            });

        return () => {
            ignore = true;
        };
    }, []);

    useEffect(() => {
        let ignore = false;

        provinceService
            .getProvinces()
            .then((rows) => {
                if (!ignore) {
                    setProvinces(rows);
                }
            })
            .catch((error: unknown) => {
                if (!ignore) {
                    setProvinceError(
                        getApiMessage(error, "Could not load provinces.")
                    );
                }
            })
            .finally(() => {
                if (!ignore) {
                    setProvinceLoading(false);
                }
            });

        return () => {
            ignore = true;
        };
    }, []);

    function openCreate() {
        setEditingId(null);
        setForm({ ...emptyForm });
        setFormError("");
    }

    async function openEdit(car: Car) {
        setFormError("");

        try {
            const fresh = await carService.getById(car.id);

            setEditingId(fresh.id);
            setForm({
                licensePlate: fresh.licensePlate,
                provinceId: fresh.provinceId,
                brandId: fresh.brandId,
                modelId: fresh.modelId,
                note: fresh.note ?? "",
            });
        } catch (error) {
            setListError(getApiMessage(error, "Could not load this car."));
        }
    }

    function closeForm() {
        setForm(null);
        setEditingId(null);
        setFormError("");
    }

    function handleBrandChange(value: string) {
        if (!form) return;

        setForm({
            ...form,
            brandId: value ? Number(value) : "",
            modelId: "",
        });

        setFormError("");
    }

    function handleModelChange(value: string) {
        if (!form) return;

        setForm({
            ...form,
            modelId: value ? Number(value) : "",
        });

        setFormError("");
    }

    const availableModels = form?.brandId
        ? models.filter((model) => model.brandId === Number(form.brandId))
        : [];

    async function submitForm(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!form) return;

        const message = validateForm(form);

        if (message) {
            setFormError(message);
            return;
        }

        const input = toInput(form);

        const duplicated = cars.some(
            (car) =>
                car.licensePlate.toLowerCase() ===
                input.licensePlate.toLowerCase() &&
                car.id !== editingId
        );

        if (duplicated) {
            setFormError("License plate already exists.");
            return;
        }

        setSaving(true);
        setFormError("");

        try {
            if (editingId) {
                await carService.update(editingId, input);
            } else {
                await carService.create(input);
            }

            closeForm();
            await loadCars();
        } catch (error) {
            setFormError(
                getApiMessage(error, "Could not save this car.")
            );
        } finally {
            setSaving(false);
        }
    }

    async function deleteCar(car: Car) {
        const confirmed = window.confirm(`Delete ${car.licensePlate}?`);

        if (!confirmed) return;

        setListError("");

        try {
            await carService.remove(car.id);

            if (editingId === car.id) {
                closeForm();
            }

            if (historyCar?.id === car.id) {
                setHistoryCar(null);
                setHistory([]);
            }

            await loadCars();
        } catch (error) {
            setListError(
                getApiMessage(error, "Could not delete this car.")
            );
        }
    }

    async function openHistory(car: Car) {
        setHistoryCar(car);
        setHistory([]);
        setHistoryError("");
        setHistoryLoading(true);

        try {
            const rows = await carService.history(car.id);
            setHistory(rows);
        } catch (error) {
            setHistoryError(
                getApiMessage(error, "Could not load history.")
            );
        } finally {
            setHistoryLoading(false);
        }
    }

    const keyword = query.trim().toLowerCase();

    const visibleCars = keyword
        ? cars.filter((car) =>
            [
                car.licensePlate,
                car.brand,
                car.model,
                car.note ?? "",
            ]
                .join(" ")
                .toLowerCase()
                .includes(keyword)
        )
        : cars;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h1 className="text-xl font-semibold text-slate-900">
                        Cars
                    </h1>
                    <p className="text-sm text-slate-500">
                        {cars.length} vehicles
                    </p>
                </div>

                <Button
                    type="button"
                    className="h-9"
                    onClick={openCreate}
                >
                    Add car
                </Button>
            </div>

            {listError && (
                <div
                    role="alert"
                    className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                    {listError}
                </div>
            )}

            {catalogError && (
                <div
                    role="alert"
                    className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                    {catalogError}
                </div>
            )}

            {provinceError && (
                <div
                    role="alert"
                    className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                    {provinceError}
                </div>
            )}

            {form && (
                <form
                    onSubmit={submitForm}
                    className="rounded-xl border bg-white p-4"
                >
                    <h2 className="mb-4 text-sm font-semibold text-slate-800">
                        {editingId ? "Edit car" : "New car"}
                    </h2>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block text-sm">
                            <span className="mb-1 block text-slate-600">
                                License plate
                            </span>
                            <input
                                value={form.licensePlate}
                                onChange={(event) =>
                                    setForm({
                                        ...form,
                                        licensePlate: event.target.value,
                                    })
                                }
                                className="h-10 w-full rounded-lg border px-3 outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={saving}
                                required
                            />
                        </label>

                        <label className="block text-sm">
                            <span className="mb-1 block text-slate-600">
                                License Plate Province
                            </span>
                            <select
                                value={form.provinceId}
                                onChange={(event) =>
                                    setForm({
                                        ...form,
                                        provinceId: event.target.value
                                            ? Number(event.target.value)
                                            : "",
                                    })
                                }
                                className="h-10 w-full rounded-lg border px-3 outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={
                                    saving ||
                                    provinceLoading ||
                                    provinces.length === 0
                                }
                                required
                            >
                                <option value="">
                                    {provinceLoading
                                        ? "กำลังโหลดจังหวัด..."
                                        : provinces.length === 0
                                            ? "ไม่มีข้อมูลจังหวัด"
                                            : "เลือกทะเบียนจังหวัด"}
                                </option>

                                {provinces.map((province) => (
                                    <option
                                        key={province.id}
                                        value={province.id}
                                    >
                                        {province.nameTh}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block text-sm">
                            <span className="mb-1 block text-slate-600">
                                Brand
                            </span>
                            <select
                                value={form.brandId}
                                onChange={(event) =>
                                    handleBrandChange(event.target.value)
                                }
                                className="h-10 w-full rounded-lg border px-3 outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={
                                    saving ||
                                    catalogLoading ||
                                    brands.length === 0
                                }
                                required
                            >
                                <option value="">
                                    {catalogLoading
                                        ? "กำลังโหลด Brand..."
                                        : brands.length === 0
                                            ? "ไม่มีข้อมูล Brand"
                                            : "เลือก Brand"}
                                </option>

                                {brands.map((brand) => (
                                    <option
                                        key={brand.id}
                                        value={brand.id}
                                    >
                                        {brand.name}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block text-sm">
                            <span className="mb-1 block text-slate-600">
                                Model
                            </span>
                            <select
                                value={form.modelId}
                                onChange={(event) =>
                                    handleModelChange(event.target.value)
                                }
                                className="h-10 w-full rounded-lg border px-3 outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={
                                    saving ||
                                    catalogLoading ||
                                    !form.brandId ||
                                    availableModels.length === 0
                                }
                                required
                            >
                                <option value="">
                                    {!form.brandId
                                        ? "กรุณาเลือก Brand ก่อน"
                                        : catalogLoading
                                            ? "กำลังโหลด Model..."
                                            : availableModels.length === 0
                                                ? "ไม่มี Model ของ Brand นี้"
                                                : "เลือก Model"}
                                </option>

                                {availableModels.map((model) => (
                                    <option
                                        key={model.id}
                                        value={model.id}
                                    >
                                        {model.name}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block text-sm sm:col-span-2">
                            <span className="mb-1 block text-slate-600">
                                Note
                            </span>
                            <input
                                value={form.note}
                                onChange={(event) =>
                                    setForm({
                                        ...form,
                                        note: event.target.value,
                                    })
                                }
                                className="h-10 w-full rounded-lg border px-3 outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={saving}
                            />
                        </label>
                    </div>

                    {formError && (
                        <p
                            role="alert"
                            className="mt-3 text-sm text-red-600"
                        >
                            {formError}
                        </p>
                    )}

                    <div className="mt-4 flex gap-2">
                        <Button
                            type="submit"
                            className="h-9"
                            disabled={
                                saving ||
                                catalogLoading ||
                                provinceLoading
                            }
                        >
                            {saving ? "Saving..." : "Save"}
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            className="h-9"
                            onClick={closeForm}
                            disabled={saving}
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            )}

            <div className="overflow-hidden rounded-xl border bg-white">
                <div className="border-b px-4 py-3">
                    <input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search plate, brand, model"
                        className="h-10 w-full rounded-lg border px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-4 py-3 font-medium">
                                    License plate
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Province
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Brand
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Model
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Note
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Updated
                                </th>
                                <th className="px-4 py-3 font-medium">
                                    Created By
                                </th>
                                <th className="px-4 py-3 font-medium text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading && (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="px-4 py-8 text-center text-slate-500"
                                    >
                                        Loading cars...
                                    </td>
                                </tr>
                            )}

                            {!loading && visibleCars.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="px-4 py-8 text-center text-slate-500"
                                    >
                                        {cars.length === 0
                                            ? "No cars yet."
                                            : "No cars match this search."}
                                    </td>
                                </tr>
                            )}

                            {!loading &&
                                visibleCars.map((car) => (
                                    <tr
                                        key={car.id}
                                        className="border-t"
                                    >
                                        <td className="px-4 py-3 font-medium text-slate-900">
                                            {car.licensePlate}
                                        </td>
                                        <td className="px-4 py-3">
                                            {car.provinceName}
                                        </td>
                                        <td className="px-4 py-3">
                                            {car.brand}
                                        </td>
                                        <td className="px-4 py-3">
                                            {car.model}
                                        </td>
                                        <td className="px-4 py-3 text-slate-500">
                                            {car.note || "-"}
                                        </td>
                                        <td className="px-4 py-3 text-slate-500">
                                            {formatTime(car.updatedAt)}
                                        </td>
                                        <td className="px-4 py-3 text-slate-500">
                                            {car.createdByName || "-"}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    className="h-8"
                                                    onClick={() => openEdit(car)}
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    className="h-8"
                                                    onClick={() => openHistory(car)}
                                                >
                                                    History
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    className="h-8"
                                                    onClick={() => deleteCar(car)}
                                                >
                                                    Delete
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {historyCar && (
                <section className="rounded-xl border bg-white">
                    <div className="flex items-center justify-between border-b px-4 py-3">
                        <h2 className="text-sm font-semibold text-slate-800">
                            History · {historyCar.licensePlate}
                        </h2>
                        <Button
                            type="button"
                            variant="ghost"
                            className="h-8"
                            onClick={() => setHistoryCar(null)}
                        >
                            Close
                        </Button>
                    </div>

                    {historyError && (
                        <p className="px-4 py-3 text-sm text-red-600">
                            {historyError}
                        </p>
                    )}

                    {historyLoading && (
                        <p className="px-4 py-6 text-sm text-slate-500">
                            Loading history...
                        </p>
                    )}

                    {!historyLoading &&
                        !historyError &&
                        history.length === 0 && (
                            <p className="px-4 py-6 text-sm text-slate-500">
                                No history for this car.
                            </p>
                        )}

                    {!historyLoading && history.length > 0 && (
                        <ul className="divide-y">
                            {history.map((item) => (
                                <li
                                    key={item.id}
                                    className="px-4 py-3 text-sm"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-medium text-slate-800">
                                            {item.action}
                                        </span>
                                        <span className="text-slate-500">
                                            {formatTime(item.createdAt)}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-slate-600">
                                        {snapshotText(item.oldData)} →{" "}
                                        {snapshotText(item.newData)}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        By:{" "}
                                        {item.performedBySnapshot?.name ?? "-"}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            )}
        </div>
    );
}

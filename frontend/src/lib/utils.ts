
import type { CarForm, CarInput } from "@/types/car";

export { cn } from "cn";

export function validateForm(values: CarForm) {
    const licensePlate = values.licensePlate.trim();

    if (licensePlate.length < 2 || licensePlate.length > 30) {
        return "License plate must be between 2 and 30 characters.";
    }

    if (!values.provinceId || values.provinceId <= 0) {
        return "Please select a province.";
    }

    if (!values.brandId || values.brandId <= 0) {
        return "Please select a brand.";
    }

    if (!values.modelId || values.modelId <= 0) {
        return "Please select a model.";
    }

    return "";
}

export function toInput(values: CarForm): CarInput {
    return {
        licensePlate: values.licensePlate.trim(),
        provinceId: Number(values.provinceId),
        modelId: Number(values.modelId),
        note: values.note.trim() || null,
    };
}

export function formatTime(value: string) {
    const normalized = value.includes("T") ? value : value.replace(" ", "T");
    const date = new Date(normalized);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleString("th-TH", {
        dateStyle: "medium",
        timeStyle: "short",
    });
}

export function snapshotText(data: Record<string, unknown> | null) {
    if (!data) {
        return "-";
    }

    const parts = [data.licensePlate, data.brand, data.model].filter(Boolean);
    const note = typeof data.note === "string" && data.note ? ` (${data.note})` : "";

    if (parts.length === 0) {
        return "-";
    }

    return `${parts.join(" ")} ${note}`.trim();
}

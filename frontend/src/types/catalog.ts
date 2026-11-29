export interface CarBrand {
    id: number;
    name: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CarModel {
    id: number;
    brandId: number;
    brandName: string;
    name: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CatalogSectionProps {
    title: string;
    items: (CarBrand | CarModel)[];
    brands?: CarBrand[];
    loading: boolean;
    onCreate: (name: string, brandId?: number) => Promise<void>;
    onUpdate: (id: number, name: string, brandId?: number) => Promise<void>;
    onDelete: (id: number) => Promise<void>;
    onReload: () => Promise<void>;
}
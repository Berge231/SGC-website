export type CatalogProduct = {
    id: number;
    name: string;
    kind: 'food' | 'bakery';
    category: string;
    categoryLabel: string;
    price: number;
    desc?: string;
    img?: string;
    active: boolean;
    portions?: {
        label: string;
        price: number;
    }[];
    inclusions?: {
        name: string;
        quantity: number;
    }[];
};

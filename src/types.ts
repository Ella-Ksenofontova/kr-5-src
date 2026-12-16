export type Product = {
    id: number,
    name: string,
    price: number,
    imageUrl: string,
    description: string,
    isAvailable: boolean,
    rating: number,
    badgeText?: string,
    badgeType?: 'new' | 'sale' | 'popular',
    category: Category,
    additionalInformation?: Record<string, string | number | boolean>
}

export type Filters = {
    priceFrom: number | null,
    priceTo: number | null,
    highRating: boolean,
    categories: Category[]
};

export type Category =
    "shoes" |
    "stationery" |
    "accessories" |
    "electronics" |
    "toys" |
    "clothes" |
    "home" |
    "books" |
    "perfume"


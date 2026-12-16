import FormField from "./FormField";
import type {Filters, Category} from "../types";
import { useEffect, useState } from "react";

const CATEGORIES: Category[] = [
    "shoes",
    "stationery",
    "accessories",
    "electronics",
    "toys",
    "clothes",
    "home",
    "books",
    "perfume"
]

const ALLOWED_NUMBERS = "0123456789"

const TRANSLATIONS: Record<Category, string> = {
    shoes: "Обувь",
    stationery: "Канцелярия",
    accessories: "Аксессуары",
    electronics: "Электроника",
    toys: "Игрушки",
    clothes: "Одежда",
    home: "Дом",
    books: "Книги",
    perfume: "Парфюмерия"
}

export default function CatalogFilters({ filters, setFilters, idSuffix = "" }: { filters: Filters, setFilters: (filters: Filters) => void, idSuffix?: string }) {
    function isValidValue(value: string): boolean {
        for (let i = 0; i < value.length; i++) {
            if (!ALLOWED_NUMBERS.includes(value[i])) {
                return false;
            }
        }

        return !(value.startsWith("0") && value.length > 1);
    }

    useEffect(() => {
        setCurrentFilters(filters)
    }, [filters]);

    const [currentFilters, setCurrentFilters] = useState(filters);

    return (
        <form className="filters-form" onSubmit={e => {
            e.preventDefault();
            setFilters(currentFilters);
        }}>
            <h3 className="filters-form__subheading">Цена</h3>
            <FormField
                label="От"
                type="number"
                name={`price-from-${idSuffix}`}
                value={String(currentFilters.priceFrom) ?? ""}
                onChange={(event) => {
                    if (!isValidValue(event.target.value)) {
                        return;
                    }
                    
                    setCurrentFilters({ ...currentFilters, priceFrom: event.target.value === "" ? null : Number(event.target.value) });
                }}
            />
            <FormField
                label="До"
                type="number"
                name={`price-to-${idSuffix}`}
                value={String(currentFilters.priceTo) ?? ""}
                onChange={(event) => { 
                    if (!isValidValue(event.target.value)) {
                        return;
                    }

                    setCurrentFilters({ ...currentFilters, priceTo: event.target.value === "" ? null : Number(event.target.value) }); 
                }}
            />
            <hr className="filters-form__divider divider"/>
            <FormField 
                label="Высокий рейтинг"
                type="checkbox"
                name={`high-rating-${idSuffix}`}
                value={String(currentFilters.highRating)}
                onChange={(event) => {
                    setCurrentFilters({ ...currentFilters, highRating: event.target.checked });
                }}
                description="4 и более ⭐"
                groupClassName="filters-form__high-rating"
            />
            <hr className="filters-form__divider divider"/>
            <h3 className="filters-form__subheading">Категории</h3>
            {CATEGORIES.map((category) => (
                <FormField
                    key={category}
                    label={TRANSLATIONS[category]}
                    type="checkbox"
                    name={category  + "-" + idSuffix}
                    value={String(currentFilters.categories.includes(category))}
                    onChange={(event) => {
                        const newCategories = event.target.checked
                            ? [...currentFilters.categories, category]
                            : currentFilters.categories.filter((c) => c !== category);
                        setCurrentFilters({ ...currentFilters, categories: newCategories });
                    }}
                />
            ))}
            <button className="filters-form__submit-button" type="submit">Применить</button>
        </form>
    )
}
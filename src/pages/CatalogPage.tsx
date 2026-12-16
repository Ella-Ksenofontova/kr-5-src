import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ProductList from "../components/ProductList";
import type { Product, Filters } from "../types";
import CatalogFilters from "../components/CatalogFilters";
import { fetchProducts } from "../api/productApi";
import MessageToast from "../components/MessageToast";
import { SetMessagesContext } from "../context";
import Dialog from "../components/Dialog";

type SortType = "price-asc" | "price-desc" | "name-asc" | "name-desc";

export default function CatalogPage() {
    const [filters, setFilters] = useState<Filters>({ priceFrom: null, priceTo: null, highRating: false, categories: [] });
    const [query, setQuery] = useState("");
    const [productsData, setProductsData] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const [error, setError] = useState("");
    const [messages, setMessages] = useState<string[]>([]);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    useEffect(() => {
        document.title = "Каталог";
        const productFetchRes = fetchProducts();
        productFetchRes.then(res => {
            if (res.ok) {
                res.products.sort((a, b) => a.price - b.price);
                setProductsData(res.products);
                setProducts(res.products);
                setFilters({
                    ...filters,
                    priceFrom: Math.min(...res.products.map(item => item.price)),
                    priceTo: Math.max(...res.products.map(item => item.price))
                })
            } else {
                setError(res.error);
            }
        }).finally(() => setIsLoading(false));
    }, [])

    function filterProducts(passedFilters?: Filters): Product[] {
        return productsData.filter((product) => {
            if ((passedFilters && passedFilters.priceFrom !== null && product.price < passedFilters.priceFrom)) {
                return false;
            }
            if ((passedFilters && passedFilters.priceTo !== null && product.price > passedFilters.priceTo)) {
                return false;
            }
            if ((passedFilters && passedFilters.highRating && product.rating < 4)) {
                return false;
            }
            if (
                (passedFilters && passedFilters.categories.length > 0 && !passedFilters.categories.includes(product.category))) {
                return false;
            }
            if (query && !product.name.toLowerCase().includes(query.toLowerCase())) {
                return false;
            }

            return true;
        });
    }

    function sortProducts(sortBy: SortType) {
        switch (sortBy) {
            case "price-asc":
                setProducts([...products].sort((a, b) => a.price - b.price));
                break;
            case "price-desc":
                setProducts([...products].sort((a, b) => b.price - a.price));
                break;
            case "name-asc":
                setProducts([...products].sort((a, b) => a.name.localeCompare(b.name)));
                break;
            case "name-desc":
                setProducts([...products].sort((a, b) => b.name.localeCompare(a.name)));
                break;
        }
    }

    return (
        <>
            <Header />
            <main className="main catalog-page">
                <div className="catalog-page__customization">
                    <h1>Каталог</h1>
                    <button className="catalog-page__filter-button" onClick={() => setIsDialogOpen(true)}><span className="visually-hidden">Фильтры</span></button>
                    <div className="input-group">
                        <label htmlFor="sort-by" className="input-group__label">Сортировать по:</label>
                        <select id="sort-by" className="input-group__select" onChange={(e) => sortProducts(e.target.value as SortType)}>
                            <option value="price-asc">Цене (по возрастанию)</option>
                            <option value="price-desc">Цене (по убыванию)</option>
                            <option value="name-asc">Названию (А-Я)</option>
                            <option value="name-desc">Названию (Я-А)</option>
                        </select>
                    </div>
                </div>
                <form className="catalog-page__search-wrapper">
                    <input type="text" className="catalog-page__search" placeholder="Поиск..." onChange={(e) => setQuery(e.target.value)} />
                    <button type="submit" className="catalog-page__search-button" onClick={(e) => {
                        e.preventDefault();
                        setProducts(filterProducts(filters));
                    }}><span className="visually-hidden">Поиск</span></button>
                </form>
                {error ? <div className="alert alert_error">{error}</div> : ""}
                {isLoading ? "Загрузка..." : <SetMessagesContext value={(message: string) => setMessages(messages.concat(message))}>
                    <ProductList products={products} />
                </SetMessagesContext>}
                {messages.map((item, index) =>
                    <MessageToast key={index} content={item} onClose={() => setMessages(messages.filter((_, idx) => idx !== index))} />
                )}
                <Dialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
                    <h2 className="heading">Фильтры</h2>
                    <CatalogFilters filters={filters} setFilters={(passedFilters) => {
                        setFilters(passedFilters);
                        setProducts(filterProducts(passedFilters));
                        setIsDialogOpen(false);
                    }} idSuffix="dialog"/>
                </Dialog>
            </main>
            <Footer />
        </>
    )
}
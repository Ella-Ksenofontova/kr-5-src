import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import type { Product } from "../types";
import { fetchProducts } from "../api/productApi";
import ProductList from "../components/ProductList";

export default function HomePage() {
    const [popularItems, setPopularItems] = useState<Product[]>([]);
    const [areProductsLoading, setAreProductsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        document.title = "Учебный интернет-магазин";
        const popularItems = fetchProducts();
        popularItems.then(res => {
            if(res.ok) {
                setPopularItems([...res.products].sort((a, b) => b.rating - a.rating).slice(0, 3));
            } else {
                setError(res.error);
            }
        }).finally(() => setAreProductsLoading(false));
    }, []);

    return (
        <>
            <Header />
            <main className="main home-page">
                <section className="hero home-page__hero">
                    <h2 className="hero__title heading">Учебный проект интернет-магазина</h2>
                    <p className="hero__description">Сделано на React в рамках КР № 5</p>
                </section>
                <section className="section home-page__advantages">
                    <h2 className="section__title heading">Почему стоит выбрать наш магазин?</h2>
                    <ul className="advantages-list list">
                        <li className="advantages-list__item list-item">
                            <img src="/kr-5-src/speed.png" alt="Иконка с часами, символ скорости доставки" className="advatages-list__image"/>
                            <p className="advantages-list__description">Быстрая доставка в пределах двух недель</p>
                        </li>
                        <li className="advantages-list__item list-item">
                            <img src="/kr-5-src/goods.png" alt="Иконка с корзиной, символ широкого ассортимента" className="advatages-list__image"/>
                            <p className="advantages-list__description">Широкий ассортимент</p>
                        </li>
                        <li className="advantages-list__item list-item">
                            <img src="/kr-5-src/speed.png" alt="Иконка 'палец вверх', символ качества" className="advatages-list__image"/>
                            <p className="advantages-list__description">Высокое качество</p>
                        </li>
                    </ul>
                </section>
                <section className="section home-page__popular">
                    <h2 className="section__title heading">Популярные товары</h2>
                    <ul className="popular-items-list list">
                       {areProductsLoading ? <p>Загрузка...</p> : error ? <p className="alert alert_error">{error}</p> : <ProductList products={popularItems}/>}
                    </ul>
                </section>
            </main>
            <Footer />
        </>
    )
}
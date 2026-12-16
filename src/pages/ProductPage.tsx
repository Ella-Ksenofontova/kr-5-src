import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Product } from "../types";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { findProductById, getCartItems, updateCartItemsInStorage } from "../api/productApi";
import MessageToast from "../components/MessageToast";

export default function ProductPage() {
    const { id: productId } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [productData, setProductData] = useState<Product | null>(null);
    const [error, setError] = useState("");
    const [cartItems, setCartItems] = useState<Product[]>([]);
    const [messages, setMessages] = useState<string[]>([]);

    useEffect(() => {
        document.title = "Загрузка...";

        const foundProductRes = findProductById(Number(productId));
        foundProductRes.then(res => {
            if (res) {
                setProductData(res);
                document.title = res.name;
            } else {
                setError("Продукт не найден");
            }
        }).finally(() => setIsLoading(false));

        const cartItemsFetchRes = getCartItems();
        setCartItems(cartItemsFetchRes);
    }, []);

    useEffect(() => {
        updateCartItemsInStorage(cartItems);
    }, [cartItems]);

    return (
        <>
            <Header />
            <main className="main product-page">
                {
                    isLoading ? <p>Загрузка...</p> : productData ?
                        <><section className="section product-info">
                            <h1 className="heading product-info__title">{productData.name}</h1>
                            <img src={productData.imageUrl} alt={productData.name} className="product-info__image" />
                            <p className="product-info__price">{productData.price} руб.</p>
                            {productData.isAvailable ?
                                <div className="product-info__buttons">
                                    <button className="button"
                                        onClick={() => {
                                            if (!cartItems.map(item => item.id).includes(productData.id)) {
                                                setCartItems(cartItems.concat(productData));
                                                setMessages(messages.concat("Товар добавлен в корзину"));
                                                setTimeout(() => setMessages(messages.slice(0, messages.length)), 3000);
                                            } else {
                                                setCartItems(cartItems.filter(item => item.id !== productData.id));
                                                setMessages(messages.concat("Товар удалён из корзины"));
                                                setTimeout(() => setMessages(messages.slice(0, messages.length)), 3000);
                                            }
                                        }}>
                                        {!cartItems.map(item => item.id).includes(productData.id) ? "Добавить в корзину" : "Удалить из корзины"}
                                    </button>
                                </div> : <p>Товара нет в наличии</p>
                            }
                            {productData.description ? <section className="section product-description">
                                <h2>Описание товара</h2>
                                <p className="product-info__description">{productData.description}</p>
                            </section> : ""}
                            {productData.additionalInformation ? <section className="section product-additional-information">
                                <h2>Дополнительные характеристики</h2>
                                <table className="product-info__additional-information">
                                    <tbody>
                                        {Object.entries(productData.additionalInformation).map(([key, value]) => (
                                            <tr key={key}>
                                                <td>{key}</td>
                                                <td>{value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </section> : ""}
                        </section></> : <p>{error}</p>
                }
                {messages.map((item, index) =>
                    <MessageToast key={index} content={item} onClose={() => setMessages(messages.filter((_, idx) => idx !== index))} />
                )}
            </main>
            <Footer />
        </>
    )
}
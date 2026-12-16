import { useEffect, useState } from "react";
import type { Product } from "../types";
import Footer from "../components/Footer";
import Header from "../components/Header";
import MessageToast from "../components/MessageToast";
import { getCartItems, updateCartItemsInStorage } from "../api/productApi";

export default function CartPage() {
    const [cartItems, setCartItems] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [messages, setMessages] = useState<string[]>([]);

    useEffect(() => {
        document.title = "Корзина";
        const fetchRes = getCartItems();
        setCartItems(fetchRes);
        setIsLoading(false);
    }, []);


    return (
        <>
            <Header />
            <main className="main cart-page">
                <h1 className="heading">Корзина</h1>
                {cartItems.length === 0 ? isLoading ? (<p>Загрузка...</p>) : (
                    <p className="no-items-message">Ваша корзина пуста.</p>
                ) : (<>
                    <ul className="cart-page__list list">
                        {cartItems.map((item) => (
                            <li key={item.id} className="cart-page__item list-item">
                                <img src={item.imageUrl} alt={item.description} className="cart-page__image"/>
                                <h2 className="cart-page__item-title">{item.name}</h2>
                                <p className="cart-page__item-price">Цена: {item.price} руб.</p>
                                <button className="cart-page__item-remove-button" onClick={() => {
                                    const updatedCartItems = cartItems.filter(cartItem => cartItem.id !== item.id);
                                    setCartItems(updatedCartItems);
                                    setMessages(messages.concat("Товар удалён из корзины"));
                                    updateCartItemsInStorage(updatedCartItems);
                                    setTimeout(() => setMessages(messages.slice(0, messages.length)), 3000);
                                }}>Удалить</button>
                            </li>
                        ))}
                    </ul>
                    <hr className="cart-page__divider divider" />
                    <p className="cart-page__total-price">Общая сумма: {cartItems.reduce((total, item) => total + item.price, 0)} руб.</p>
                    <a className="cart-page__checkout-button" href="/kr-5-src/order">Перейти к оформлению</a>
                </>
                )}

                {messages.map((item, index) =>
                    <MessageToast key={index} content={item} onClose={() => setMessages(messages.filter((_, idx) => idx !== index))} />
                )}
            </main>
            <Footer />
        </>
    )
}
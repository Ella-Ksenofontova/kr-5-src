import { useEffect, useState } from "react";
import type { Product } from "../types";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FormField from "../components/FormField";
import { getCartItems, updateCartItemsInStorage } from "../api/productApi";
import type { FieldToValidate } from "../utils/formValidation";
import validateForm from "../utils/formValidation";
import MessageToast from "../components/MessageToast";

export default function OrderPage() {
    const [cartItems, setCartItems] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [cardData, setCardData] = useState({
        cardNumber: "",
        owner: "",
        expires: "",
        cvv: ""
    });
    const [customerData, setCustomerData] = useState({
        fullName: "",
        birthDate: "",
        phoneOrEmail: ""
    });
    const [messages, setMessages] = useState<string[]>([]);
    const [errors, setErrors] = useState({
        cardNumber: "",
        owner: "",
        expires: "",
        cvv: "",
        fullName: "",
        birthDate: "",
        phoneOrEmail: ""
    })

    useEffect(() => {
        document.title = "Оформление заказа";
        const cartItemsFetchRes = getCartItems();
        setCartItems(cartItemsFetchRes);
        setIsLoading(false);
    }, []);

    return (
        <>
            <Header />
            <main className="order-page main">
                <section className="section order-info">
                    <h1 className="heading">Оформить заказ</h1>
                    {
                        isLoading ?
                            <p>Загрузка...</p> :
                            <>
                                <h2 className="heading">{cartItems.length ? `Товаров: ${cartItems.length}` : "Товаров пока нет"}</h2>
                                <ul className="order-items-list list">
                                    {
                                        cartItems.map(item =>
                                            <li className="order-items-list__list-item list-item" key={item.id}>
                                                <img src={item.imageUrl} alt={item.name} className="order-items-list__image" />
                                                <h3 className="heading order-items-list__heading">{item.name}</h3>
                                                <p className="order-items-list__price">{item.price} руб.</p>
                                                <button className="button button_danger" onClick={() => {
                                                    setCartItems(cartItems.filter(i => i.id !== item.id));
                                                    updateCartItemsInStorage(cartItems.filter(i => i.id !== item.id));
                                                }}>Удалить из корзины</button>
                                            </li>
                                        )
                                    }
                                </ul>
                                <p className="order-info__total">Итого: {cartItems.map(item => item.price).reduce((prev, current) => prev + current, 0)} руб.</p>
                            </>
                    }
                </section>
                <section className="section customer-info">
                    <form className="customer-info__form" noValidate onSubmit={(e) => {
                        e.preventDefault();

                        const fieldsToValidate: FieldToValidate[] = [
                            {
                                name: "cardNumber",
                                value: cardData.cardNumber,
                                fieldType: "cardNumber"
                            }, {
                                name: "owner",
                                value: cardData.owner,
                                fieldType: "text"
                            },
                            {
                                name: "cvv",
                                value: cardData.cvv,
                                fieldType: "cvv"
                            }, {
                                name: "expires",
                                value: cardData.expires,
                                fieldType: "expires"
                            }, {
                                name: "fullName",
                                value: customerData.fullName,
                                fieldType: "text"
                            }, {
                                name: "birthDate",
                                value: customerData.birthDate,
                                fieldType: "date"
                            },
                            {
                                name: "phoneOrEmail",
                                value: customerData.phoneOrEmail,
                                fieldType: "emailOrPhone"
                            }
                        ];

                        const validationRes = validateForm(fieldsToValidate);
                        if (validationRes.ok) {
                            setMessages(messages.concat("Заказ оформлен"));
                            setCartItems([]);
                            updateCartItemsInStorage([]);
                            setCardData({
                                cvv: "",
                                expires: "",
                                owner: "",
                                cardNumber: ""
                            });
                            setCustomerData({
                                fullName: "",
                                birthDate: "",
                                phoneOrEmail: ""
                            })
                            setTimeout(() => setMessages(messages.slice(0, messages.length)), 3000);
                            setErrors({
                                cardNumber: "",
                                owner: "",
                                expires: "",
                                cvv: "",
                                fullName: "",
                                birthDate: "",
                                phoneOrEmail: ""
                            })
                        } else {
                            setErrors(validationRes.errors as {
                                cardNumber: string,
                                owner: string,
                                expires: string,
                                cvv: string,
                                fullName: string,
                                birthDate: string,
                                phoneOrEmail: string
                            });
                        }
                    }}>
                        <div className="customer-info__bank-cards">
                            <div className="customer-info__bank-card_front">
                                <FormField label="Номер карты:" name="card-number" value={cardData.cardNumber} onChange={(e) => setCardData({
                                    ...cardData,
                                    cardNumber: e.target.value
                                })}
                                    autocomplete="cc-number" />
                                <p className="error-message">
                                    {errors.cardNumber}
                                </p>
                                <FormField label="Владелец:" name="card-owner" value={cardData.owner} onChange={(e) => setCardData({
                                    ...cardData,
                                    owner: e.target.value
                                })}
                                    autocomplete="cc-name" />
                                <p className="error-message">
                                    {errors.owner}
                                </p>
                                <FormField label="Срок действия:" name="expires" value={cardData.expires} onChange={(e) => setCardData({
                                    ...cardData,
                                    expires: e.target.value
                                })}
                                    autocomplete="cc-exp" />
                                <p className="error-message">
                                    {errors.expires}
                                </p>
                            </div>
                            <div className="customer-info__bank-card_back">
                                <FormField label="CVV-код:" name="cvv" value={cardData.cvv} onChange={(e) => setCardData({
                                    ...cardData,
                                    cvv: e.target.value
                                })}
                                    autocomplete="cc-csc" />
                                <p className="error-message">
                                    {errors.cvv}
                                </p>
                            </div>
                        </div>
                        <FormField name="fullName" label="ФИО:" value={customerData.fullName} onChange={(e) => setCustomerData({
                            ...customerData,
                            fullName: e.target.value
                        })}
                            autocomplete="name" />
                        <p className="error-message">
                            {errors.fullName}
                        </p>
                        <FormField name="phoneOrEmail" label="Телефон или email:" value={customerData.phoneOrEmail} onChange={(e) => setCustomerData({
                            ...customerData,
                            phoneOrEmail: e.target.value
                        })}
                        />
                        <p className="error-message">
                            {errors.phoneOrEmail}
                        </p>
                        <FormField name="birthDate" label="Дата рождения:" type="date" value={customerData.birthDate} onChange={(e) => setCustomerData({
                            ...customerData,
                            birthDate: e.target.value
                        })}
                            autocomplete="bday" />
                        <p className="error-message">
                            {errors.birthDate}
                        </p>
                        <button className="button" disabled={isLoading || !cartItems.length}>Готово</button>
                    </form>
                </section>
                {messages.map((item, index) => <MessageToast key={index} content={item} onClose={() => setMessages(messages.filter((_, idx) => idx !== index))} />)}
            </main>
            <Footer />
        </>
    )
}
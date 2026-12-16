import type { Product } from "../types";
import { SetMessagesContext } from "../context";
import { useContext } from "react";

export default function ProductCard({ productInfo, cartItems, onCartUpdate}: {
    productInfo: Product,
    cartItems: Product[],
    onCartUpdate: (cartItems: Product[]) => void
}) {
    const addMessage = useContext(SetMessagesContext);

    return (
        <article className="product-card">
            {productInfo.badgeText && (
                <span className={`product-card__badge ${productInfo.badgeType}`}>
                    {productInfo.badgeText}
                </span>
            )}
            <img src={productInfo.imageUrl} alt={productInfo.name} className="product-card__image" />
            <div className="product-card__info">
                <h3 className="product-card__name">{productInfo.name}</h3>
                <p className="product-card__description">{productInfo.description}</p>
                <div className="product-card__wrapper">
                    <p className="product-card__rating">⭐ {productInfo.rating}</p>
                    <p className="product-card__price">{`${productInfo.price.toFixed(2)} руб.`}</p>
                </div>
                <a className="product-card__button" href={`/kr-5-src/catalog/${productInfo.id}`}>
                    Подробнее
                </a>
                <button className="product-card__button" disabled={!productInfo.isAvailable}
                onClick={() => {
                    if (cartItems.map(i => i.id).includes(productInfo.id)) {
                        onCartUpdate(cartItems.filter(item => item.id !== productInfo.id));
                        addMessage("Товар удалён из корзины");
                    } else {
                        onCartUpdate(cartItems.concat(productInfo));
                        addMessage("Товар добавлен в корзину");
                    }
                }}>
                    {productInfo.isAvailable ? (cartItems.map(i => i.id).includes(productInfo.id) ? 'Удалить из корзины' :
                "Добавить в корзину") : 'Нет в наличии'}
                </button>
            </div>
        </article>
    );
}
import { useState } from "react";

export default function Header() {
    const [menuIsOpen, setMenuIsOpen] = useState(false);

    return (
        <header className="header">
            <h1><a className="header__link" href="/kr-5-src/">MyShop</a></h1>
            <button className={`header__menu-button ${menuIsOpen ? 'header__menu-button_open' : ''}`} onClick={() => setMenuIsOpen(!menuIsOpen)}>
                <div className="visually-hidden">Открыть меню</div>
                <span className="header__menu-stripe"></span>
            </button>
            <nav className={`header__nav ${menuIsOpen ? 'header__nav_open' : ''}`}>
                <ul className="header__nav-list list">
                    <li className="header__nav-item"><a href="/kr-5-src/catalog" className="header__nav-link">Каталог</a></li>
                    <li className="header__nav-item"><a href="/kr-5-src/contacts" className="header__nav-link">Обратная связь</a></li>
                    <li className="header__nav-item"><a href="/kr-5-src/cart" className="header__nav-link">Корзина</a></li>
                </ul>
            </nav>
        </header>
    )
}
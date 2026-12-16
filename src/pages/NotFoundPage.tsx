import { useEffect } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function NotFoundPage() {
    useEffect(() => {
        document.title = "Страница не найдена";
    }, []);
    return (
        <>
            <Header />
            <main className="main not-found-page">
                <h1 className="heading">Страница не найдена</h1>
                <a href="/kr-5-src/">Вернуться на главную</a>
            </main>
            <Footer />
        </>
    )
}
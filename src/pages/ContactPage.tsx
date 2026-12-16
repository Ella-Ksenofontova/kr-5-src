import { useEffect, useState } from "react"
import Accordion from "../components/Accordion"
import Dialog from "../components/Dialog"
import Footer from "../components/Footer"
import Header from "../components/Header"
import FormField from "../components/FormField"
import validateForm, { type FieldToValidate } from "../utils/formValidation"
import MessageToast from "../components/MessageToast"

export default function ContactPage() {
    useEffect(() => {
        document.title = "Обратная связь";
    }, []);

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        phoneOrEmail: "",
        message: ""
    });
    const [errors, setErrors] = useState({
        fullName: "",
        phoneOrEmail: "",
        message: ""
    })
    const [messages, setMessages] = useState<string[]>([]);

    return (
        <>
            <Header />
            <main className="main contact-page">
                <h1>Часто задаваемые вопросы</h1>
                <Accordion title="Сколько стоит доставка?" content="Доставка всех товаров абсолютно бесплатная!" />
                <Accordion title="Каков срок возврата?" content="Если Вас не устроило качество товара, то Вы можете вернуть его в течение двух недель. Обратите внимание, что некоторые категории товаров не подлежат возврату." />
                <h2>Всё ещё остались вопросы?</h2>
                <button className="button" onClick={() => setIsDialogOpen(true)}>
                    Связаться с нами
                </button>
                <Dialog isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
                    <p>Заполните форму, и мы свяжемся с вами в течение двух рабочих дней.</p>
                    <form className="contact-form" noValidate onSubmit={(e) => {
                        e.preventDefault();
                        const fieldsToValidate: FieldToValidate[] = [
                            {
                                name: "fullName",
                                value: formData.fullName,
                                fieldType: "text"
                            },
                            {
                                name: "phoneOrEmail",
                                value: formData.phoneOrEmail,
                                fieldType: "emailOrPhone"
                            },
                            {
                                name: "message",
                                value: formData.message,
                                fieldType: "text"
                            }
                        ];

                        const validationRes = validateForm(fieldsToValidate);
                        if (validationRes.ok) {
                            setMessages(messages.concat("Заявка отправлена"));
                            setIsDialogOpen(false);
                            setErrors({
                                fullName: "",
                                phoneOrEmail: "",
                                message: ""
                            });
                            setFormData({
                                fullName: "",
                                phoneOrEmail: "",
                                message: ""
                            })
                        } else {
                            setErrors(validationRes.errors as {
                                fullName: string,
                                phoneOrEmail: string,
                                message: string
                            });
                        }
                    }}>
                        <FormField label="Имя" type="text" name="fullName" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} />
                        <p className="error-message">{errors.fullName}</p>
                        <FormField label="Телефон или email" name="phoneOrEmail" value={formData.phoneOrEmail} onChange={(e) => setFormData({ ...formData, phoneOrEmail: e.target.value })} />
                        <p className="error-message">{errors.phoneOrEmail}</p>
                        <label htmlFor="message">Что бы Вы хотели обсудить?</label>
                        <textarea id="message" name="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}></textarea>
                        <p className="error-message">{errors.message}</p>
                        <button type="submit" className="button">Отправить</button>
                    </form>
                </Dialog>
                {messages.map((item, index) =>
                    <MessageToast key={index} content={item} onClose={() => setMessages(messages.filter((_, idx) => idx !== index))} />
                )}
            </main>
            <Footer />
        </>
    )
}
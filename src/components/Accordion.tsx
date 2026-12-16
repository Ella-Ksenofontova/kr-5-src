import { useState } from "react";

export default function Accordion({ title, content }: { title: string, content: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`accordion ${isOpen ? "accordion_open" : ""}`}>
            <h3 className="accordion__title" onClick={() => setIsOpen(!isOpen)}>
                {title}
            </h3>
            <p className="accordion__content">{content}</p>
        </div>
    )
}
type FieldType = "text" | "emailOrPhone" | "email" | "cardNumber" | "cvv" | "expires" | "date";

export type FieldToValidate = {
    name: string,
    value: string,
    fieldType: FieldType
};

type ValidationResult = {
    ok: boolean,
    errors: Record<string, string>
}

export default function validateForm(fields: FieldToValidate[]): ValidationResult {
    const errors: Record<string, string> = {};
    let isValid = true;
    for (let field of fields) {
        if (field.fieldType === "text") {
            const validationResult = validateText(field.value);
            if (!validationResult) {
                isValid = false;
                errors[field.name] = "Введите непустой текст";
            }
        } else if (field.fieldType === "emailOrPhone") {
            const validationResult = validateEmail(field.value) || validatePhone(field.value);
            if (!validationResult) {
                isValid = false;
                errors[field.name] = "Введите корректный телефон или email";
            }
        } else if (field.fieldType === "email") {
            const validationResult = validateEmail(field.value);
            if (!validationResult) {
                isValid = false;
                errors[field.name] = "Введите корректный email";
            }
        } else if (field.fieldType === "cardNumber") {
            const validationResult = validateCardNumber(field.value);

            if (!validationResult) {
                isValid = false;
                errors[field.name] = "Введите корректный номер карты";
            }
        } else if (field.fieldType === "cvv") {
            const validationResult = validateCVV(field.value);

            if (!validationResult) {
                isValid = false;
                errors[field.name] = "Введите корректный CVV-код";
            }
        } else if (field.fieldType === "expires") {
            const validationResult = validateExpireTime(field.value);

            if (!validationResult) {
                isValid = false;
                errors[field.name] = "Введите корректный срок действия карты";
            }
        } else if (field.fieldType === "date") {
            const validationResult = validateDate(field.value);

            if (!validationResult) {
                isValid = false;
                errors[field.name] = "Введите корректную дату";
            }
        }
    }

    return {
        ok: isValid,
        errors
    }
}

function validateText(text: string) {
    return text.trim().length > 0;
}

function validateEmail(email: string) {
    const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
    return regex.test(email.trim());
}

function validatePhone(phone: string) {
    const regex = /^(\+?\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;
    return regex.test(phone.trim());
}

function validateCardNumber(cardNumber: string) {
    const regex = /^\d{4} ?\d{4} ?\d{4} ?\d{4}$/;
    return regex.test(cardNumber.trim());
}

function validateCVV(cvv: string) {
    return /^\d{3}$/.test(cvv.trim());
}

function validateExpireTime(expires: string) {
    const regex = /^\d{2}\/\d{2}$/;
    return regex.test(expires.trim());
}

function validateDate(date: string) {
   return Number.isFinite(Date.parse(date));
}
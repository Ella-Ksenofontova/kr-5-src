export default function FormField({ label, name, type = 'text', value, onChange, description="", autocomplete="off", className="", groupClassName=""}: {
    label: string;
    name: string;
    type?: string;
    value: string;
    description?: string;
    autocomplete?: string;
    className?: string;
    groupClassName?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
    return (
        <div className={`input-group ${groupClassName}`}>
            <label htmlFor={name} className="input-group__label">{label}</label>
            <input
                id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    autoComplete={autocomplete}
                    className={`input-group__input input-group__input_type_${type} ${className}`}
                />  
                {description ? <p className="input-group__description">{description}</p> : null}
            </div>
        )
}
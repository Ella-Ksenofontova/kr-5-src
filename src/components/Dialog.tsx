export default function Dialog({ isOpen, children, onClose }: { isOpen: boolean, children: React.ReactNode, onClose: () => void }) {
    return (
        <dialog open={isOpen} className="dialog">
            <button className="dialog__close" onClick={onClose}>
                &times;
            </button>
            <div className="dialog__content">
                {children}
            </div>
        </dialog>
    )
}
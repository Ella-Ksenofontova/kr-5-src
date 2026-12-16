export default function MessageToast({ content, onClose }: { content: string, onClose: () => void }) {
    return (
        <div className="message-toast">
            <button className="message-toast__close-button" onClick={onClose}>&times;</button>
            <p className="message-toast__content">
                {content}
            </p>
        </div>
    )
}
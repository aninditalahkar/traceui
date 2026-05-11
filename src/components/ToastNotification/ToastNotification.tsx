type ToastNotificationProps = {
    message: string
}
function ToastNotification({
    message,
}: ToastNotificationProps) {
    return (
        <div
        className="
        fixed
        top-5
        right-5
        bg-[#161b22]
        border border-[#30363d]
        text-green-400
        px-5 py-3
        rounded-lg
        shadow-xl
        animate-pulse
        z-50"
        >
            {message}
        </div>
    )
}
export default ToastNotification

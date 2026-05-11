type StatusBadgeProps = {
    status?: "success" | "error" | "warning"
    text: string
}
function StatusBadge({
    status= "success",
    text,
}: StatusBadgeProps) {
    const styles = {
        success:
        "bg-green-500/10 text-green-400 border border-green-500/20",
        error:
        "bg-red-500/10 text-red-400 border border-red-500/20",
        warning:
        "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    }
    return (
        <span 
        className={`px-3 py-1 rounded-full text-sm font-medium inline-flex items-center gap-2 ${styles[status]}`}>
            
            <span className="w-2 h-2 rounded-full bg-current" />
            {text}
            </span>
    )
}
export default StatusBadge
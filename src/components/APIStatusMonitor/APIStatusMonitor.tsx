import { useEffect, useState } from "react";
const statuses = [
    "Online",
    "Slow Response",
    "API Failed",
    "Reconnecting...",
]
function APIStatusMonitor({
    initialStatus = "Online",
}) {
    const [status, setStatus] = useState(initialStatus)

    useEffect(() => {
        if (initialStatus) return
        
        const interval = setInterval(() => {
            const randomStatus = 
            statuses[
                Math.floor(
                    Math.random() * statuses.length
                )
            ]
            setStatus(randomStatus)
        }, 3000)
        return () => clearInterval(interval)
    }, [])
    const statusStyles = {
        "Online":
        "bg-green-500/10 text-green-400 border border-green-500/20",
        "Slow Response":
        "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
        "API Failed":
        "bg-red-500/10 text-red-400 border border-red-500/20",
        "Reconnecting...":
        "bg-blue-500/10 text-blue-400 border border-blue-500/20",

    }
    return (
        <div 
        className="
        bg-[#161b22]
        border border-[#30363d]
        rounded-xl
        p-5
        w-fit
        fade-up">
            <p className="text-sm text-gray-400 mb-3">
                API Status
            </p>
            <div className={`
            px-4 py-2 rounded-lg text-sm font-medium
            inline-flex items-center gap-2
            ${statusStyles[status as keyof typeof statusStyles]}
            `}
            >
                <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                {status}
            </div>
        </div>
    )
}
export default APIStatusMonitor
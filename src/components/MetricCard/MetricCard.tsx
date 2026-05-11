import { useEffect, useState } from "react"
type MetricCardProps = {
    label: string
    value: number
    suffix?: string
    change?: string
}
function MetricCard({
    label,
    value,
    suffix = "",
    change,
}: MetricCardProps) {
    const [count, setCount] = useState(0)
    useEffect(() => {
        let start = 0
        const interval = setInterval(() => {
            start += 1
            setCount(start)
            if (start >= value) {
                clearInterval(interval)
            }
        }, 20)
        return () => clearInterval(interval)
    }, [value])

    return (
        <div className="bg-[#161b22]
        border border-[#30363d]
        rounded-xl
        p-5
        min-w-[220px]
        shadow-[0_0_30px_rgba(0,255,180,0.04)]
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-[0_0_40px_rgba(0,255,180,0.12)]
        fade-up"
        >
            {/* Label */}
            <p className="text-sm text-gray-400">
                {label}
            </p>

            {/* Main Value */}
            <h2 className="text-3xl font-bold mt-2 text-white">
                {count}{suffix}
            </h2>
            {/* Change */}
            {change && (
                <p className="mt-3 text-sm text-green-400">
                    {change}
                </p>
            )}
            </div>
        
    )
}
export default MetricCard
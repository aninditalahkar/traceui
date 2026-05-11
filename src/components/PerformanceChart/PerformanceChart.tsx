import { useEffect, useState } from "react"
import {
    LineChart,
    Line,
    Area,
    ResponsiveContainer,
    XAxis,
    Tooltip,
} from "recharts"
function PerformanceChart() {
const [data, setData] = useState([
    {time: "12:00", usage: 40},
    {time: "12:05", usage: 55},
    {time: "12:10", usage: 48},
    {time: "12:15", usage: 70},
])
useEffect(() => {
    const interval = setInterval(() => {
        const newUsage = 
        Math.floor(Math.random() * 40) + 40

        const newTime =
        new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        })
        setData((prevData) => {
            const updatedData = [
                ...prevData,
                {
                    time: newTime,
                    usage: newUsage,
                },
            ]
            return updatedData.slice(-6)
        })
    }, 5000)
    return () => clearInterval(interval)
}, [])
    return (
        <div className="
        mt-10
        p-5
        rounded-xl
        border border-[#30363d]
        bg-[#161b22]
        fade-up"
        >
            <h2 className="text-xl
            font-semibold
            mb-6">
                Performance Overview
            </h2>
            <div className="h-72">
                <ResponsiveContainer
                width="100%"
                height={300}
                >
                    <LineChart data={data}>
                        <XAxis dataKey="time" />
                        <Tooltip />
                        <Area 
                        type="monotone"
                        dataKey="usage"
                        stroke="none"
                        fill="#00ffb3"
                        fillOpacity={0.08}
                        />
                        <Line 
                        type="monotone"
                        dataKey="usage"
                        stroke="#00ffb3"
                        strokeWidth={3}
                        dot={false}
                        isAnimationActive={true}
                        animationDuration={800}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
export default PerformanceChart
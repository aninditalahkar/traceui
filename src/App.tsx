import TerminalWindow from "./components/TerminalWindow/TerminalWindow"
import StatusBadge from "./components/StatusBadge/StatusBadge"
import CommandBlock from "./components/CommandBlock/CommandBlock"
import MetricCard from "./components/MetricCard/MetricCard"
import { useEffect, useState } from "react"
import LogsPanel from "./components/LogsPanel/LogsPanel"
import APIStatusMonitor from "./components/APIStatusMonitor/APIStatusMonitor"
import Sidebar from "./components/Sidebar/Sidebar"
import PerformanceChart from "./components/PerformanceChart/PerformanceChart"
import ToastNotification from "./components/ToastNotification/ToastNotification"
import LoadingSkeleton from "./components/LoadingSkeleton/LoadingSkeleton"
import { initialLogs } from "./data/mockLogs"
function App() {
    const [darkMode, setDarkMode] = 
    useState(() => {
        const savedTheme =
        localStorage.getItem("theme")
        return savedTheme === "dark"
    })
    const [logs, setLogs] = useState(initialLogs)
    const fullCommand = "npm install trace-ui"
    const [typedCommand, setTypedCommand] = useState("")
useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
        setTypedCommand(
            fullCommand.slice(0, index)
        )
        index++
        if (index > fullCommand.length) {
            clearInterval(interval)
        }
    }, 120)
    return () => clearInterval(interval)
    }, [])
    const [showToast, setShowToast] = useState(false)
    const [sidebarOpen, setSidebarOpen] = 
    useState(false)
    const [loading, setLoading] = 
    useState(true)
    const [cpuUsage, setCpuUsage] =
    useState(42)
    const [memoryUsage, setMemoryUsage] =
    useState(6.2)
    const [apiLatency, setApiLatency] = 
    useState(128)
    useEffect(() => {
        const interval = setInterval(() => {
            setCpuUsage(
                Math.floor(Math.random() * 40) +30
            )
            setMemoryUsage(
                Number(
                    (
                        Math.random() * 4+4
                    ).toFixed(1)
                )
            )
            setApiLatency(
                Math.floor(Math.random() * 100)+ 80
            )
        }, 7000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        localStorage.setItem(
            "theme",
            darkMode ? "dark" : "light"
        )
    }, [darkMode])

    useEffect(() => {
        const interval = setInterval(() => {
            setLogs((prevLogs) => {
                const updatedLogs = [
                ...prevLogs,
                `[${new Date().toLocaleTimeString()}] New system event`,
                ]
                const staticLogs = prevLogs.slice(0, 3)
                const dynamicLogs = updatedLogs.slice(-3)
                return [...staticLogs, ...dynamicLogs];
        })
        }, 3000)
        return () => clearInterval(interval)
        }, [])
        
        useEffect(() => {
            const timeout = setTimeout(() => {
                setLoading(false)
            }, 4000)
            return () => clearTimeout(timeout)
        }, [])
        const [searchTerm, setSearchTerm] = useState("")
        const filteredLogs = logs.filter((log) =>
        log.toLowerCase().includes(searchTerm.toLowerCase())
    )
    return(
        <div className={`min-h-screen flex transition-colors ${
            darkMode
            ? "bg-[#0d1117] text-white"
            : "bg-gray-100 text-black"
        }`} >
            {showToast && (
                <ToastNotification
                message="✓ Deployment successful"
                />
            )}
            <Sidebar sidebarOpen={sidebarOpen} />
            <div className="flex-1 p-10 ml-64 overflow-y-auto h-screen">
        
                <button 
                onClick={() =>
                    setSidebarOpen(!sidebarOpen)
                }
                className="
                md:hidden
                mb-6
                px-4 py-2
                rounded-lg
                bg-[#21262d]"
                >
                    ≡
                </button>
                <div className="flex items-center gap-4 mb-4">
            <h1 className="text-5xl font-bold tracking-tight">
                TraceUI
            </h1>
            <div className="relative">
                <span className="text-2xl">🔔</span>
                <span className="absolute
                -top-2
                -right-2
                bg-red-500
                text-white
                text-xs
                w-5
                h-5
                rounded-full
                flex
                items-center
                justify-center
                animate-pulse"
                > 
                3
                </span>
                </div>
                </div>
                <p className="text-gray-400 mb-8">
                    Realtime infrastructure monitoring dashboard
                </p>
            <button
            onClick={() =>
                setDarkMode(!darkMode)
            }
            className="mb-8
            px-4 py-2
            rounded-lg
            bg-[#21262d]
            text-sm
            hover:bg-[#30363d]
            transition-colors">
                {darkMode
                ? "Switch to Light Mode"
                : "Switch to Dark Mode"}
            </button>
            <button
            onClick={() => {
                setShowToast(true)

                setTimeout(() => {
                    setShowToast(false)
                }, 3000)
            }}
            className="
            px-4 py-2
            rounded-lg
            bg-green-500/20
            text-green-400
            hover:bg-green-500/30
            transition-colors
            mb-8
            ml-4"
            >
                Simulate Deployment
            </button>
            <div className="max-w-3xl">
                <TerminalWindow title="npm">
                    <p>$ npm install trace-ui</p>
                    <p className="mt-2 text-cyan-400">
                        [OK] Packages installed successfully
                    </p>
                </TerminalWindow>
            
            <div className="mt-6 flex gap-4">
                <StatusBadge status="success" text="System Online" />
                <StatusBadge status="warning" text="High Memory Usage" />
                <StatusBadge status="error" text="API Failed" />
            </div>
            <div className="mt-8 max-w-2xl">
                <CommandBlock command={typedCommand} />
            </div>
            <div className="mt-8 flex gap-5 flex-wrap">
                <MetricCard
                label="CPU Usage"
                value={cpuUsage}
                suffix="%"
                change="+8%" 
                />
                <MetricCard 
                label="Memory"
                value={memoryUsage}
                suffix="GB"
                change="-2%" />
                <MetricCard 
                label="API Latency"
                value={apiLatency}
                suffix="ms"
                change="+12ms" />
            </div>
            <div className="mt-6">
            <input
            type="text"
            placeholder="Search logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="
            w-full
            mb-4
            px-4
            py-2
            rounded-xl
            bg-[#161b22]
            border border-[#30363d]
            text-white
            outline-none
            focus:border-cyan-400
            transition-colors"
            />
        
                <LogsPanel logs={filteredLogs} />
            </div>
            <div className="mt-8">
                <APIStatusMonitor />
               {loading ? (
                <LoadingSkeleton />
               ) : (
                <>
        
                <PerformanceChart />
                </>
               )}
            </div>
        </div>
        </div>
        </div>
    )
}
export default App
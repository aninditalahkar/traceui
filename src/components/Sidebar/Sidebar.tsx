const navItems = [
    "Dashboard",
    "Logs",
    "Analytics",
    "Deployments",
    "Settings",
]
type SidebarProps = {
    sidebarOpen: boolean
}
function Sidebar({
    sidebarOpen,
}: SidebarProps) {
    return (
        <div className={`
        fixed top-0 left-0
        h-screen w-64
        bg-[#11161d]
        border-r border-[#30363d]
        p-6
        transition-transform
        duration-300
        z-40"
        ${sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"}
            md:translate-x-0
        `}
        >
            {/* Logo */}
            <h1 className="text-2xl
            font-bold
            mb-10
            text-white"
            >
                TraceUI
            </h1>
            {/* Navigation */}
            <div className="space-y-3">
                {navItems.map((item) => (
                    <button
                    key={item}
                    className="
                    w-full
                    text-left
                    px-4 py-3
                    rounded-lg
                    text-gray-300
                    hover:bg-[#21262d]
                    hover:text-white
                    transition-all"
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    )
}
export default Sidebar
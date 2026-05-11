type TerminalWindowProps = {
    title?: string
    children?: React.ReactNode
}
function TerminalWindow({
    title = "terminal",
    children,
}: TerminalWindowProps) {
    return (
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.01] shadow-[0_0_40px_rgba(0,255,180,0.08)">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0d1117] border-b border-[#30363d]">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <p className="text-sm text-[#7ee787] font-mono">
                    {title}
                </p>
                <div />
            </div>
            {/* Content */}
            <div className="p-5 font-mono text-sm text-green-400">
                {children}
            </div>
        </div>
    
    )
}
export default TerminalWindow

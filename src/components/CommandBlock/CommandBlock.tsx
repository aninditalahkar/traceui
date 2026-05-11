import { useState } from "react"
type CommandBlockProps = {
    command: string
}
function CommandBlock({
    command,
}: CommandBlockProps) {
    const [copied, setCopied] = useState(false)
    return (
        <div 
        className="
        bg-[#161b22]
        border border-[#30363d]
        rounded-lg
        px-4 py-3
        flex items-center justify-between
        font-mono"
        >
            {/* Left Side */ }
            <div className="flex items-center gap-3">
                <span className="text-green-400">$</span>

                <p className="text-gray-200">
                    {command}
                </p>
            </div>
            {/* Copy Button */}
            <button 
            onClick={() => {
                navigator.clipboard.writeText(command)
                setCopied(true)
                setTimeout(() => {
                    setCopied(false)
                }, 2000)
            }}
            className="text-xs
            px-3 py-1
            rounded-md
            bg-[#21262d]
            hover:bg-[#30363d]
            transition-colors" >
                {copied ? "Copied!" : "Copy"}
            </button>
        </div>
    )
}
export default CommandBlock
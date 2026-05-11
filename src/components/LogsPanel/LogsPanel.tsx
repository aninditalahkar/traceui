type LogsPanelProps = {
    logs: string[]
}
function LogsPanel({ logs }: LogsPanelProps) {
    return (
        <div className="bg-[#161b22]
        border border-[#30363d]
        rounded-xl
        p-4
        font-mono
        text-sm
        text-green-400
        space-y-2">
            {logs.map((log, index) => (
                <p key={index}>
                    {log}
                </p>
            ))}
        </div>
    )
}
export default LogsPanel
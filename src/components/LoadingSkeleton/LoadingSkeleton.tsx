function LoadingSkeleton() {
    return (
        <div 
        className="
        mt-10
        flex gap-5 flex-wrap"
        >
            {[1, 2, 3].map((item) => (
                <div
                key={item}
                className="
                w-72 h-40
                rounded-xl
                bg-gray-600
                border border-[#30363d]
                animate-pulse"
                />
            ))}
        </div>
    )
}
export default LoadingSkeleton
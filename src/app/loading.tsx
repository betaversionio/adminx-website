export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-neutral-950">
      <div className="flex flex-col items-center gap-4">
        {/* Animated logo */}
        <div className="relative">
          <div className="h-16 w-16 animate-pulse rounded-2xl bg-gradient-to-br from-[#2C6DFF] to-[#6EE7FF]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">A</span>
          </div>
        </div>

        {/* Loading dots */}
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#2C6DFF] [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#2C6DFF] [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#2C6DFF]" />
        </div>

        {/* Loading text */}
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Loading...
        </p>
      </div>
    </div>
  );
}

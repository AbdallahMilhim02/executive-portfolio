export function Monogram({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-flex items-center justify-center rounded-md bg-zinc-900 font-serif text-[13px] font-semibold leading-none tracking-tight text-teal-300 dark:bg-white dark:text-teal-700 ${className}`}
    >
      AM
    </span>
  );
}

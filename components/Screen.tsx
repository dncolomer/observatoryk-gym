export function Screen({
  children,
  className = "",
  wide = false,
}: {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`relative mx-auto flex h-[var(--gym-h)] max-h-[var(--gym-h)] w-full flex-col overflow-hidden px-3.5 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] ${
        wide ? "max-w-5xl sm:px-6" : "max-w-[390px] px-3.5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

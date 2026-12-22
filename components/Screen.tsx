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
      className={`mx-auto flex h-dvh max-h-dvh w-full flex-col overflow-hidden px-3.5 sm:px-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] ${
        wide ? "max-w-5xl" : "max-w-2xl"
      } ${className}`}
    >
      {children}
    </div>
  );
}

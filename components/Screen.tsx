export function Screen({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto flex h-dvh max-h-dvh w-full max-w-lg flex-col overflow-hidden px-3 pt-[max(0.4rem,env(safe-area-inset-top))] pb-[max(0.4rem,env(safe-area-inset-bottom))] ${className}`}
    >
      {children}
    </div>
  );
}

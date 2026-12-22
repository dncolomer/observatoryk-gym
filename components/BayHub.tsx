export function BayHub({
  size = 280,
  minutes,
}: {
  size?: number;
  minutes?: number;
}) {
  return (
    <div
      className="relative mx-auto overflow-hidden pointer-events-none"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <div className="absolute inset-0 spin-slow opacity-90">
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "conic-gradient(from 40deg, transparent 0 10%, #ffb000 11%, transparent 14% 32%, #19d7ff 34%, transparent 37% 58%, #ffb000 60%, transparent 63% 82%, #19d7ff 84%, transparent 87% 100%)",
            maskImage:
              "radial-gradient(circle, transparent 58%, black 59%, black 64%, transparent 65%)",
            WebkitMaskImage:
              "radial-gradient(circle, transparent 58%, black 59%, black 64%, transparent 65%)",
            filter: "drop-shadow(0 0 12px #ffb000) drop-shadow(0 0 18px #19d7ff)",
          }}
        />
      </div>
      <div className="absolute inset-[2%] spin-rev">
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "conic-gradient(from 210deg, transparent 0 20%, #19d7ff 22%, transparent 25% 70%, #ffb000 72%, transparent 75% 100%)",
            maskImage:
              "radial-gradient(circle, transparent 68%, black 69%, black 73%, transparent 74%)",
            WebkitMaskImage:
              "radial-gradient(circle, transparent 68%, black 69%, black 73%, transparent 74%)",
            filter: "drop-shadow(0 0 10px #19d7ff)",
          }}
        />
      </div>
      <div className="absolute inset-[14%] rounded-full border border-amber/40 pulse-ring" />
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-[16%] h-auto w-auto drop-shadow-[0_0_18px_rgba(25,215,255,0.45)]"
      >
        <defs>
          <linearGradient id="bayCore" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16324a" />
            <stop offset="55%" stopColor="#071018" />
            <stop offset="100%" stopColor="#120c04" />
          </linearGradient>
        </defs>
        <polygon
          points="100,18 168,56 168,144 100,182 32,144 32,56"
          fill="url(#bayCore)"
          stroke="#19d7ff"
          strokeWidth="1.6"
        />
        <polygon
          points="100,48 140,72 140,128 100,152 60,128 60,72"
          fill="none"
          stroke="#ffb000"
          strokeWidth="1.2"
          opacity="0.9"
        />
        <polygon
          points="100,78 118,88 118,112 100,122 82,112 82,88"
          fill="#19d7ff"
          opacity="0.18"
          stroke="#19d7ff"
          strokeWidth="1"
        />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const r = ((deg - 90) * Math.PI) / 180;
          const x = 100 + Math.cos(r) * 62;
          const y = 100 + Math.sin(r) * 62;
          return (
            <g key={deg}>
              <line
                x1="100"
                y1="100"
                x2={x}
                y2={y}
                stroke="#19d7ff"
                strokeWidth="0.7"
                opacity="0.55"
              />
              <circle cx={x} cy={y} r="4.2" fill="#05070d" stroke="#ffb000" strokeWidth="1.2" />
            </g>
          );
        })}
        <circle cx="100" cy="100" r="7" fill="#ffb000" className="pulse-ring" />
      </svg>
      {typeof minutes === "number" && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="font-display text-[4.2rem] leading-none tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] sm:text-[4.8rem]">
            {minutes}
            <span className="ml-1 text-[2rem]">MIN</span>
          </div>
          <div className="mt-1 max-w-[11rem] text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
            Unassisted this week
          </div>
        </div>
      )}
    </div>
  );
}

export function SolarBurst({ size = 260 }: { size?: number }) {
  return (
    <div className="relative mx-auto overflow-hidden burst-in pointer-events-none" style={{ width: size, height: size }}>
      <div
        className="ray-spin absolute inset-[-8%] opacity-80"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, rgba(255,176,0,0.0) 0 6deg, rgba(255,176,0,0.55) 6.5deg, rgba(255,176,0,0) 9deg)",
          maskImage:
            "radial-gradient(circle, transparent 30%, black 40%, black 54%, transparent 64%)",
          WebkitMaskImage:
            "radial-gradient(circle, transparent 30%, black 40%, black 54%, transparent 64%)",
        }}
      />
      <svg viewBox="0 0 200 200" className="relative h-full w-full">
        <polygon
          points="100,22 170,62 170,138 100,178 30,138 30,62"
          fill="none"
          stroke="#19d7ff"
          strokeWidth="3"
        />
        <polygon
          points="100,48 148,76 148,124 100,152 52,124 52,76"
          fill="#ffb000"
          opacity="0.95"
        />
        <polygon
          points="100,72 124,86 124,114 100,128 76,114 76,86"
          fill="#fff3c0"
        />
      </svg>
    </div>
  );
}

export function RelayWell() {
  return (
    <div className="absolute inset-[24%] grid place-items-center">
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_0_16px_#19d7ff]">
        <polygon
          points="60,8 108,34 108,86 60,112 12,86 12,34"
          fill="#071018"
          stroke="#19d7ff"
          strokeWidth="1.8"
        />
        <polygon
          points="60,32 84,46 84,74 60,88 36,74 36,46"
          fill="none"
          stroke="#ffb000"
          strokeWidth="1.4"
        />
        <circle cx="60" cy="60" r="8" fill="#19d7ff" opacity="0.85" />
      </svg>
    </div>
  );
}

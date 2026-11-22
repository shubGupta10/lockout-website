import Image from "next/image";

interface DeviceMockupProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  showBottomEdge?: boolean;
}

export function DeviceMockup({
  src,
  alt,
  className = "",
  imageClassName = "w-full h-full object-cover object-top",
  priority = false,
  loading,
  showBottomEdge = false,
}: DeviceMockupProps) {
  // Unified outer metallic chassis rounding
  const outerRounding = showBottomEdge
    ? "rounded-[2.75rem]"
    : "rounded-t-[2.75rem] rounded-b-none";

  // Unified inner black glass bezel padding
  const bezelPadding = showBottomEdge
    ? "p-[8px]"
    : "pt-[8px] px-[8px] pb-0";

  // Unified screen viewport rounding
  const screenRounding = showBottomEdge
    ? "rounded-[1.85rem]"
    : "rounded-t-[1.85rem] rounded-b-none";

  return (
    <div className={`relative select-none shrink-0 ${className}`}>
      {/* PIXEL HARDWARE BUTTONS (Right Rail: Power on Top, Volume Below) */}
      {/* Power Button */}
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-[22%] w-[3.5px] h-11 bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-800 rounded-r-sm shadow-sm z-0"
      />
      {/* Volume Rocker */}
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-[35%] w-[3.5px] h-20 bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-800 rounded-r-sm shadow-sm z-0"
      />

      {/* OUTER ANODIZED ALUMINUM CHASSIS */}
      <div
        className={`relative w-full h-full flex flex-col bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-900 p-[2.5px] shadow-[0_20px_50px_rgba(0,0,0,0.35)] ${outerRounding}`}
      >
        {/* Metallic rim specular highlight */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] z-50 ${outerRounding}`}
        />

        {/* INNER BLACK GLASS BEZEL */}
        <div
          className={`relative w-full h-full flex flex-col bg-zinc-950 ${bezelPadding} ${outerRounding} overflow-hidden`}
        >
          {/* Top Earpiece Speaker Slit */}
          <div
            aria-hidden="true"
            className="absolute top-[4px] left-1/2 -translate-x-1/2 w-14 h-[2px] bg-zinc-800/90 rounded-full z-40"
          />

          {/* SCREEN VIEWPORT */}
          <div
            className={`relative w-full h-full overflow-hidden ${screenRounding} bg-white dark:bg-[#121212] flex flex-col ring-1 ring-white/10`}
          >
            {/* Center: Pixel Hole-Punch Selfie Camera */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 top-2.5 w-3.5 h-3.5 rounded-full bg-black ring-1 ring-white/15 flex items-center justify-center shadow-inner z-40 pointer-events-none"
            >
              {/* Subtle sapphire lens glint */}
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-950/90 ring-[0.5px] ring-blue-400/35" />
            </div>

            {/* APP SCREENSHOT */}
            <div className="relative w-full h-full flex-1">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 1024px) 300px, 400px"
                className={imageClassName}
                priority={priority}
                loading={loading ?? (priority ? "eager" : undefined)}
              />
            </div>

            {/* Subtle Screen Glass Glare */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06] pointer-events-none z-30"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
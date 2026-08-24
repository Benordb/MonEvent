type LogoProps = {
  compact?: boolean;
  inverted?: boolean;
};

export function Logo({ compact = false, inverted = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={[
          "flex h-11 w-11 items-center justify-center rounded-full border text-xs font-semibold tracking-[0.28em]",
          inverted
            ? "border-white/20 bg-white/10 text-white"
            : "border-line bg-white/70 text-foreground",
        ].join(" ")}
      >
        SH
      </div>

      <div className="flex flex-col">
        <span
          className={[
            "text-[0.68rem] uppercase tracking-[0.34em]",
            inverted ? "text-white/70" : "text-muted",
          ].join(" ")}
        >
          Түр wordmark
        </span>
        <span
          className={[
            "font-medium tracking-[0.22em]",
            compact ? "text-sm" : "text-base",
            inverted ? "text-white" : "text-foreground",
          ].join(" ")}
        >
          SELENE HOUSE
        </span>
      </div>
    </div>
  );
}

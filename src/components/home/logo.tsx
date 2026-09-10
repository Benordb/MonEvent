import Image from "next/image";

type LogoProps = {
  compact?: boolean;
  inverted?: boolean;
};

export function Logo({ compact = false, inverted = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src={inverted ? "/logo/transparent-white.png" : "/logo/transparent.png"}
        alt="Benord House"
        width={140}
        height={52}
        priority
        className={compact ? "h-7 w-auto" : "h-8 w-auto sm:h-9"}
      />
      <div className="hidden flex-col sm:flex">
        <span
          className={[
            "font-display text-sm italic tracking-tight",
            inverted ? "text-white" : "text-foreground",
          ].join(" ")}
        >
          Benord House
        </span>
        <span
          className={[
            "text-[0.62rem] uppercase tracking-[0.3em]",
            inverted ? "text-white/55" : "text-muted",
          ].join(" ")}
        >
          Эвент студи
        </span>
      </div>
    </div>
  );
}

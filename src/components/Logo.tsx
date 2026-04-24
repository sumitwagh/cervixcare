import logo from "@/assets/logo.svg";

export function Logo({ className = "", showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img src={logo} alt="CervixCare logo" className="h-8 w-auto" />
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-foreground">CervixCare</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            HPV Screening Suite
          </span>
        </div>
      )}
    </div>
  );
}

import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border p-8 md:p-10 backdrop-blur-2xl transition-all duration-500",
        "border-[var(--theme-border)] bg-[var(--theme-card-bg)] shadow-[0_1px_3px_var(--theme-shadow)]",
        hover &&
        "hover:-translate-y-2 hover:bg-[var(--theme-surface-hover)] hover:border-[var(--theme-border-hover)] hover:shadow-[0_20px_50px_var(--theme-shadow)]",
        className
      )}
    >
      {/* Subtle Inner Glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[var(--theme-card-glow)] to-transparent opacity-50" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

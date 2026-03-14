import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "accent" | "success" | "neutral";
  className?: string;
}

const variants = {
  gold: "bg-gold-500/10 text-gold-400 border-gold-500/20",
  accent: "bg-accent-500/10 text-accent-400 border-accent-500/20",
  success: "bg-green-500/10 text-green-400 border-green-500/20",
  neutral: "bg-[var(--theme-surface)] text-[var(--theme-text-secondary)] border-[var(--theme-border)]",
};

export function Badge({ children, variant = "gold", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

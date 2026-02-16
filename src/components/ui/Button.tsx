import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "gold" | "outline-white" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-500 text-white hover:bg-accent-400 active:bg-accent-600 shadow-[0_0_15px_rgba(0,114,181,0.2)] hover:shadow-[0_0_20px_rgba(0,114,181,0.35)]",
  secondary:
    "bg-white/8 text-white/80 backdrop-blur-md hover:bg-white/15 active:bg-white/20 border border-white/10",
  gold:
    "bg-gold-500 text-dark-950 hover:bg-gold-400 active:bg-gold-600 shadow-[0_0_15px_rgba(201,168,76,0.2)]",
  "outline-white":
    "border border-white/20 text-white/70 hover:bg-white/8 hover:text-white hover:border-white/30",
  ghost:
    "text-white/50 hover:text-white hover:bg-white/5",
};

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className,
  disabled,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-7 py-3 text-[11px] font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed";

  if (href) {
    return (
      <a
        href={href}
        className={cn(baseStyles, variants[variant], className)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(baseStyles, variants[variant], className)}
    >
      {children}
    </button>
  );
}

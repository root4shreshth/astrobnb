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
        "relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 md:p-10 backdrop-blur-2xl",
        hover &&
        "transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.06] hover:border-white/[0.2] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      {/* Subtle Inner Glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/[0.05] to-transparent opacity-50" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";

interface OverlineProps {
  children: React.ReactNode;
  className?: string;
}

export function Overline({ children, className }: OverlineProps) {
  return (
    <span
      className={cn(
        "mb-4 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-accent-400",
        "before:inline-block before:h-[1px] before:w-8 before:bg-gradient-to-r before:from-accent-500 before:to-transparent",
        className
      )}
    >
      {children}
    </span>
  );
}

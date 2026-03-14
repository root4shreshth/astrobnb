import { cn } from "@/lib/utils";
import { Container } from "./Container";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  bg?: "dark" | "darker" | "glass" | "accent";
}

export function SectionWrapper({
  children,
  id,
  className,
  bg = "dark",
}: SectionWrapperProps) {
  /* Theme-aware backgrounds via CSS custom properties */
  const bgStyles = {
    dark: "bg-[var(--theme-bg)]",
    darker: "bg-[var(--theme-bg-alt)]",
    glass: "bg-[var(--theme-bg-glass)] backdrop-blur-sm border-y border-[var(--theme-border)]",
    accent: "bg-accent-950/20",
  };

  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28 transition-colors duration-400",
        bgStyles[bg],
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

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
  const bgStyles = {
    dark: "bg-dark-900",
    darker: "bg-dark-950",
    glass: "bg-dark-800/50 backdrop-blur-sm border-y border-white/5",
    accent: "bg-accent-950/20", // Subtle tinted section
  };

  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28",
        bgStyles[bg],
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

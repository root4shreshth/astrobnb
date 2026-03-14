import { cn } from "@/lib/utils";

interface InputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  className?: string;
}

export function Input({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  error,
  className,
}: InputProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <label className="block text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--theme-text-secondary)]">
        {label}
        {required && <span className="text-error ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={cn(
          "w-full rounded-2xl border bg-[var(--theme-input-bg)] px-6 py-4 text-base text-[var(--theme-text)] outline-none transition-all duration-300 backdrop-blur-md",
          "placeholder:text-[var(--theme-text-muted)]",
          "focus:border-accent-500/50 focus:bg-[var(--theme-surface-hover)] focus:ring-4 focus:ring-accent-500/10",
          error ? "border-error/50" : "border-[var(--theme-input-border)]"
        )}
      />
      {error && <p className="text-[10px] font-medium text-error/80">{error}</p>}
    </div>
  );
}

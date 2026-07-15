import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  loading,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50";
  const variants = {
    primary:
      "bg-[var(--color-gold)] text-[var(--color-ink)] hover:brightness-110",
    secondary:
      "border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)]/10",
    ghost: "text-[var(--color-ivory)]/80 hover:text-[var(--color-ivory)]",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? "처리 중..." : children}
    </button>
  );
}

interface CardProps {
  children: ReactNode;
  className?: string;
  selected?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = "", selected, onClick }: CardProps) {
  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      className={`relative rounded-xl border p-6 text-[var(--color-ink)] shadow-sm transition-all ${
        selected
          ? "scale-[1.02] border-[var(--color-gold)] bg-[#faf6ee] ring-4 ring-[var(--color-gold)]/25 shadow-lg shadow-[var(--color-gold)]/10"
          : "border-[var(--color-gold)]/20 bg-[var(--color-ivory)] opacity-80 hover:border-[var(--color-gold)]/50 hover:opacity-100"
      } ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {selected && (
        <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-gold)] text-sm font-bold text-[var(--color-ink)]">
          ✓
        </span>
      )}
      {children}
    </div>
  );
}

export function PageContainer({
  children,
  title,
  subtitle,
  centered = false,
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  centered?: boolean;
}) {
  const align = centered ? "text-center" : "";

  return (
    <div className={`mx-auto w-full max-w-3xl px-4 py-8 md:py-12 ${align}`}>
      {title && (
        <h1 className="font-serif text-2xl text-[var(--color-ivory)] md:text-3xl">
          {title}
        </h1>
      )}
      {subtitle && (
        <p className="mt-2 text-[var(--color-ivory)]/70">{subtitle}</p>
      )}
      <div className="mt-8">{children}</div>
    </div>
  );
}

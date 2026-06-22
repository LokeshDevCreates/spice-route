import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered && "text-center", className)}>
      {eyebrow && (
        <p className="text-saffron text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-playfair font-bold leading-tight",
          light
            ? "text-charcoal-900"
            : "text-ivory",
          "text-3xl sm:text-4xl lg:text-5xl"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed max-w-2xl",
            centered && "mx-auto",
            light ? "text-charcoal-50/70" : "text-ivory/60"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-6 h-px",
          centered ? "mx-auto w-20" : "w-20",
          "bg-gradient-to-r from-transparent via-saffron to-transparent"
        )}
        aria-hidden="true"
      />
    </div>
  );
}

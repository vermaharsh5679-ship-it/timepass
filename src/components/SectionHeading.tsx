interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <div
        className={`flex items-center gap-3 ${isCenter ? "justify-center" : "justify-start"}`}
      >
        <span
          className={`h-px w-8 ${isDark ? "bg-champagne-light/70" : "bg-champagne/70"}`}
          aria-hidden="true"
        />
        <p
          className={`text-[11px] font-medium tracking-[0.22em] uppercase ${
            isDark ? "text-champagne-light" : "text-champagne-dark"
          }`}
        >
          {eyebrow}
        </p>
        {isCenter && (
          <span
            className={`h-px w-8 ${isDark ? "bg-champagne-light/70" : "bg-champagne/70"}`}
            aria-hidden="true"
          />
        )}
      </div>

      <h2
        className={`mt-4 font-serif text-4xl font-light leading-[1.12] tracking-[-0.01em] sm:text-5xl ${
          isDark ? "text-ivory" : "text-espresso"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-[15px] leading-relaxed ${
            isDark ? "text-sand/80" : "text-taupe"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: SectionHeadingProps) {
  const titleColor = light ? "text-white" : "text-navy";
  const subtitleColor = light ? "text-white/80" : "text-navy/70";
  const eyebrowColor = light ? "text-white/70" : "text-carmin";

  return (
    <div>
      {eyebrow && (
        <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-3 text-3xl font-extrabold sm:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-lg ${subtitleColor}`}>{subtitle}</p>
      )}
    </div>
  );
}

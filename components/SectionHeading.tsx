interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 gold-underline ${
          light ? "text-[#0a0a0a]" : "text-[#f5f5f5]"
        } ${centered ? "inline-block" : ""}`}
        style={{ fontFamily: "Playfair Display, serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-6 text-base md:text-lg max-w-2xl leading-relaxed ${
            light ? "text-[#1a1a1a]" : "text-[#9ca3af]"
          } ${centered ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

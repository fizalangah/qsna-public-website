type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  inverse?: boolean;
  center?: boolean;
};

export function SectionHeading({ eyebrow, title, text, inverse = false, center = false }: SectionHeadingProps) {
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className={`eyebrow ${inverse ? "text-gold" : ""}`}>{eyebrow}</p>
      <h2
        className={`font-display mt-3 text-3xl leading-tight sm:text-4xl lg:text-[2.65rem] ${inverse ? "text-ivory" : "text-deep"}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed ${inverse ? "text-ivory/70" : "text-muted-foreground"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, text, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-deep/10 bg-[#F1ECE1]">
      <div className="geometric-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-display mt-4 max-w-4xl text-4xl leading-tight text-deep sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {text}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

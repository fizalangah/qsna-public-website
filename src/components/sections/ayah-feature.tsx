import type { Dictionary } from "@/i18n";

export function AyahFeature({ dictionary }: { dictionary: Dictionary }) {
  return (
    <section className="relative overflow-hidden surface-deep" aria-labelledby="ayah-heading">
      <div className="geometric-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-32 start-[-8rem] size-80 rounded-full border border-gold/20" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 end-[-6rem] size-96 rounded-full border border-gold/10" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
        <p id="ayah-heading" className="eyebrow text-gold">
          {dictionary.home.ayahEyebrow}
        </p>
        <div className="ayah-reveal mt-6 overflow-hidden" lang="ar" dir="rtl">
          <div className="ayah-marquee flex w-max gap-12 font-arabic text-4xl leading-[1.8] font-bold sm:text-5xl lg:text-6xl">
            <span className="ayah-flow whitespace-nowrap">رَبِّ زِدْنِي عِلْمًا</span>
            <span className="ayah-flow whitespace-nowrap" aria-hidden="true">رَبِّ زِدْنِي عِلْمًا</span>
          </div>
        </div>
        <div className="gold-rule mx-auto mt-8 w-40" aria-hidden="true" />
        <div className="mt-7 overflow-hidden">
          <div className="ayah-marquee ayah-marquee-slow flex w-max gap-10 font-display text-xl text-ivory/90 sm:text-2xl">
            <span className="whitespace-nowrap">{dictionary.home.ayahTranslation}</span>
            <span className="whitespace-nowrap" aria-hidden="true">{dictionary.home.ayahTranslation}</span>
          </div>
        </div>
        <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-gold uppercase">
          {dictionary.home.ayahReference}
        </p>
        <p className="mt-4 text-sm text-ivory/55">{dictionary.home.ayahCaption}</p>
      </div>
    </section>
  );
}

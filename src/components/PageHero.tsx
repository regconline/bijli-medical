import PatternRing from "./PatternRing";
import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="grain relative overflow-hidden bg-sage-800 text-white">
      <PatternRing className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] animate-[spin_120s_linear_infinite] opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-24 md:pt-20">
        <Reveal>
          <p className="eyebrow text-lime-300">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.08] md:text-6xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sage-100/85">{intro}</p>}
        </Reveal>
      </div>
      <div className="tri-band" />
    </section>
  );
}

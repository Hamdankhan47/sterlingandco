export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-secondary/30 pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 hidden size-[30rem] -translate-y-1/2 rounded-full border border-accent/15 lg:block"
      />
      <div className="container-shell relative grid gap-8 py-14 sm:py-20 lg:min-h-[25rem] lg:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] lg:items-end lg:gap-16 lg:py-20">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-title mt-5 max-w-5xl">{title}</h1>
        </div>
        <div className="max-w-2xl border-l border-accent/60 pl-5 sm:pl-7 lg:mb-1">
          <p className="text-lg leading-8 text-muted-foreground">{description}</p>
          <p className="mt-6 font-mono text-[0.65rem] tracking-[0.16em] text-accent-strong">
            STERLING &amp; CO <span className="px-2 text-border">/</span> UK
          </p>
        </div>
      </div>
    </section>
  );
}

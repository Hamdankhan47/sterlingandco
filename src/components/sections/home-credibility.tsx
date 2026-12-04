const facts = [
  {
    label: "For UK limited companies",
    detail: "Accounting and business-related services for limited companies across the United Kingdom.",
  },
  {
    label: "Remote or in person",
    detail: "Meetings can be arranged remotely or at the Slough office.",
  },
  {
    label: "Qualified expertise",
    detail: "An ACCA-qualified accountant is part of the team.",
  },
];

export function HomeCredibility() {
  return (
    <section className="border-b border-border bg-secondary/25">
      <div className="container-shell grid gap-6 py-8 lg:grid-cols-[0.55fr_1.45fr] lg:items-center lg:gap-12">
        <p className="eyebrow">Sterling &amp; CO at a glance</p>
        <dl className="grid gap-6 sm:grid-cols-3 sm:gap-0">
          {facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`border-l border-accent/50 pl-5 ${index > 0 ? "sm:ml-5 sm:pl-6" : ""}`}
            >
              <dt className="font-display text-xl leading-tight">{fact.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {fact.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

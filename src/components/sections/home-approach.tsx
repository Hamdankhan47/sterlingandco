const principles = [
  ["Clear communication", "Know what is needed and what comes next."],
  ["Practical support", "Accounting and business services focused on day-to-day needs."],
  ["Flexible meetings", "Remote and in-person options can be discussed."],
  ["UK-wide service", "Support for businesses across the United Kingdom."],
];

export function HomeApproach() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow">Why Choose Sterling &amp; CO</p>
          <h2 className="section-heading mt-5">
            More than accounting. A partner in your business journey.
          </h2>
        </div>
        <ol className="grid border-t border-border sm:grid-cols-2">
          {principles.map(([title, description], index) => (
            <li
              key={title}
              className={`grid content-start gap-2 border-b border-border py-6 sm:px-5 ${index % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pl-0"} ${index < 2 ? "sm:pr-8" : ""}`}
            >
              <span className="font-mono text-xs tracking-[0.14em] text-accent-strong">
                0{index + 1}
              </span>
              <span className="font-display text-2xl leading-tight">{title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

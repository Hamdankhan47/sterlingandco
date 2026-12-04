import { faqs } from "@/lib/content";

export function HomeFaq() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow">Frequently Asked Questions</p>
          <h2 className="section-heading mt-5">A few useful answers.</h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold marker:text-accent-strong">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="shrink-0 font-display text-2xl font-normal text-accent-strong transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-prose pr-10 leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

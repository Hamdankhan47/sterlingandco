import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const supportAreas = [
  ["Accounts and Financial Reporting", "/services/accounting"],
  ["Tax and Compliance", "/services/tax-and-compliance"],
  ["Business Advisory and Support", "/services/advisory"],
];

export function HomeHero() {
  return (
    <section className="hero-editorial relative isolate overflow-hidden border-b border-border pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 top-1/2 hidden size-[38rem] -translate-y-1/2 rounded-full border border-accent/10 xl:block"
      />
      <div className="container-shell grid gap-12 py-14 sm:py-16 xl:grid-cols-[1.08fr_0.92fr] xl:items-center xl:gap-16 xl:py-20">
        <div className="relative z-10 max-w-3xl">
          <p className="eyebrow">STERLING &amp; CO</p>
          <h1 className="hero-title">
            Clarity in <span className="text-accent-strong">numbers.</span>
            <span className="mt-1 block">Confidence in business.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            From day-to-day accounting to tax compliance and business support,
            we help UK businesses stay financially organised, meet their
            obligations and make informed decisions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-accent bg-accent px-6 text-sm font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              Book a Consultation <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-full border border-border px-6 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-strong"
            >
              Make an Enquiry
            </Link>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-border/80 pt-5 text-sm text-muted-foreground">
            {["UK-wide support", "For limited companies", "Remote or in person"].map(
              (fact) => (
                <li key={fact} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent"
                  />
                  {fact}
                </li>
              ),
            )}
          </ul>
        </div>

        <aside className="hero-visual relative isolate flex min-h-[28rem] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border bg-secondary p-6 sm:min-h-[32rem] sm:p-8 xl:min-h-[35rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-14 grid size-64 place-items-center rounded-full border border-accent/25 sm:size-80"
          >
            <span className="font-display text-[13rem] leading-none text-accent/15 sm:text-[17rem]">S</span>
            <span className="absolute inset-5 rounded-full border border-accent/20" />
          </div>
          <div className="relative z-10 flex items-center justify-between gap-4">
            <p className="eyebrow">Areas of support</p>
            <span className="font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground">
              STERLING / UK
            </span>
          </div>
          <div className="relative z-10 mt-20">
            <p className="max-w-sm font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
              A clearer view of your business finances.
            </p>
            <ol className="mt-10">
              {supportAreas.map(([label, href], index) => (
                <li key={label} className="border-t border-foreground/15">
                <Link
                  href={href}
                  className="group grid grid-cols-[2rem_1fr_auto] items-center gap-3 py-4 text-sm transition-colors hover:text-accent-strong focus-visible:text-accent-strong"
                >
                  <span className="font-mono text-[0.65rem] text-accent-strong">
                    0{index + 1}
                  </span>
                  <span className="font-medium">{label}</span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong" />
                </Link>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </section>
  );
}

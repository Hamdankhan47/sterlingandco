import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeIntro() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-8 border-t border-border pt-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16">
        <div className="flex items-start gap-5">
          <span className="font-display text-5xl leading-none text-accent-strong">01</span>
          <div>
            <p className="eyebrow">About Sterling &amp; CO</p>
            <p className="mt-3 text-sm text-muted-foreground">A practical approach to accounting</p>
          </div>
        </div>
        <div>
          <h2 className="section-heading max-w-4xl">
            Accounting with clarity.{" "}
            <span className="text-accent-strong">Advice with purpose.</span>
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Sterling & CO provides accounting and business-related services
            for limited companies throughout the UK. Our aim is to help
            businesses stay organised, meet their obligations and make
            informed decisions. Support is available remotely and in person.
            </p>
            <Link
              href="/about"
              className="inline-flex w-fit items-center gap-2 border-b border-accent pb-2 text-sm font-semibold text-accent-strong transition-colors hover:text-foreground"
            >
              Discover our story <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

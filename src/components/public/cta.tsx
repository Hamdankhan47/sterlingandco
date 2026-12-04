import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ConsultationCta() {
  return (
    <section className="border-y border-accent/40 bg-primary text-primary-foreground">
      <div className="container-shell grid gap-8 py-14 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-foreground/75">
            Start a conversation
          </p>
          <h2 className="section-heading mt-4 max-w-3xl">
            Let’s bring clarity to your business finances.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-primary-foreground/80">
            Whether you need ongoing accounting support or advice on a
            specific matter, tell us what you are looking for and we can
            discuss the next step.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex h-12 items-center gap-2 rounded-full border border-background bg-background px-6 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-95">
            Book a Consultation <ArrowRight className="size-4" />
          </Link>
          <Link href="/contact" className="inline-flex h-12 items-center rounded-full border border-primary-foreground/40 px-6 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-foreground">
            Make an Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}

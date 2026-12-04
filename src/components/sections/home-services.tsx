import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceCategories } from "@/lib/content";

export function HomeServices() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Our Services</p>
            <h2 className="section-heading mt-5">
              Practical support for every stage of your business.
            </h2>
          </div>
          <p className="max-w-prose self-end text-lg leading-relaxed text-muted-foreground">
            Explore the services Sterling & CO provides. We can discuss the scope
            that fits your business and requirements.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-10 md:grid-cols-2 xl:grid-cols-3">
          {serviceCategories.map((service, index) => (
            <li key={service.slug} className="min-w-0">
              <Link
                href={`/services/${service.slug}`}
                className="group grid h-full grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-x-3 border-t border-border py-6 transition-colors hover:border-accent-strong focus-visible:border-accent-strong"
              >
                <span className="pt-1 font-mono text-xs text-accent-strong">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="font-display text-2xl leading-tight">{service.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </span>
                </span>
                <ArrowUpRight className="mt-1 size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

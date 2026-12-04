import Link from "next/link";
import { ArrowRight } from "lucide-react";

const resourceTypes = [
  "Articles",
  "Tax updates",
  "Business guides",
  "Company news",
  "Downloads",
];

export function HomeInsights() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="border-y border-border bg-secondary/30 px-6 py-8 sm:px-8 sm:py-10">
          <p className="eyebrow">Insights &amp; Resources</p>
          <h2 className="section-heading mt-5">
            Useful thinking. Clearly presented.
          </h2>
          <Link
            href="/resources"
            className="mt-7 inline-flex items-center gap-2 border-b border-accent pb-2 text-sm font-semibold text-accent-strong transition-colors hover:text-foreground"
          >
            Browse resources <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="py-2 lg:py-6">
          <p className="eyebrow">A note from Sterling &amp; CO</p>
          <p className="max-w-prose leading-relaxed text-muted-foreground">
            Guides and updates will be published here when approved. For
            advice about your business, tell us what you need and we can
            discuss it with you.
          </p>
          <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">
            {resourceTypes.map((resourceType, index) => (
              <li
                key={resourceType}
                className="flex items-center gap-3 border-t border-border py-3 text-sm text-muted-foreground"
              >
                <span className="font-mono text-[0.65rem] text-accent-strong">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {resourceType}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

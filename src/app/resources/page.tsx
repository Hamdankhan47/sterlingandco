import Link from "next/link";
import { PageHero } from "@/components/public/page-hero";
import { GradientArrowUpRight } from "@/components/ui/gradient-arrow-up-right";

const resources = [
  { slug: "welcome-to-sterling-co", title: "Welcome to Sterling & CO", category: "Company News", status: "[Draft placeholder]" },
  { slug: "business-records-guide", title: "A practical guide to organised business records", category: "Business Guides", status: "[Content placeholder]" },
  { slug: "tax-update-placeholder", title: "Tax update", category: "Tax Updates", status: "[Awaiting verified content]" },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Resources & Insights" title="Guidance for informed business decisions." description="Articles, tax updates, business guides, company news and downloads." />
      <section className="section-space">
        <div className="container-shell">
          <ol className="mt-3 grid gap-3 sm:grid-cols-2 2xl:grid-cols-2">
            {resources.map((resource, index) => (
              <li key={resource.slug}>
                <Link href={`/resources/${resource.slug}`} className={`card-surface card-interactive group flex h-full flex-col gap-3 p-5 sm:p-6 ${index === 0 ? "2xl:col-span-2" : ""}`}>
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent-strong">{resource.category}</span>
                  <span>
                    <span className="block text-lg font-semibold">{resource.title}</span>
                    <span className="mt-2 block text-sm text-muted-foreground">{resource.status}</span>
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-accent-strong">
                    Read resource <GradientArrowUpRight className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted-foreground">
            Tax-related material must be reviewed and verified before publication.
          </p>
        </div>
      </section>
    </>
  );
}

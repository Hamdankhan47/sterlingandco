import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/public/page-hero";
import { ConsultationCta } from "@/components/public/cta";
import { industries, serviceCategories } from "@/lib/content";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  return { title: industry?.name ?? "Industry" };
}

export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <Suspense fallback={<div className="container-shell py-24" role="status">Loading industry information…</div>}>
      <IndustryPageContent params={params} />
    </Suspense>
  );
}

async function IndustryPageContent({
  params,
}: {
  params: PageProps<"/industries/[slug]">["params"];
}) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();

  return (
    <>
      <PageHero eyebrow={`Industry · SIC ${industry.sic}`} title={industry.name} description={industry.description} />
      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <p className="eyebrow">Industry Introduction</p>
            <h2 className="mt-5 text-3xl font-semibold">Relevant accounting and business considerations</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              Businesses in this section can discuss accounting, tax, payroll, bookkeeping and advisory requirements with Sterling & CO. Inclusion in this directory does not imply verified specialist industry experience.
            </p>
          </div>
          <aside className="border-l border-border pl-6 sm:pl-8">
            <p className="eyebrow">Related Services</p>
            <div className="mt-5 flex flex-col gap-3">
              {serviceCategories.slice(0, 5).map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`} className="text-sm text-muted-foreground hover:text-accent-strong">{service.name}</Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
      <section className="border-y border-border bg-secondary/40 py-16">
        <div className="container-shell">
          <p className="eyebrow">Common Questions</p>
          <details className="mt-6 border-y border-border py-5">
            <summary className="cursor-pointer list-none font-semibold">Does this page confirm specialist experience?</summary>
            <p className="mt-3 text-muted-foreground">No. It provides an industry directory entry only. Relevant experience should be confirmed directly before engagement.</p>
          </details>
          <details className="border-b border-border py-5">
            <summary className="cursor-pointer list-none font-semibold">Can an initial consultation be remote?</summary>
            <p className="mt-3 text-muted-foreground">Yes. Remote and in-person meeting options can be discussed through the enquiry form.</p>
          </details>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}

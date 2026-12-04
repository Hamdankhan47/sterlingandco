import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/public/page-hero";
import { ConsultationCta } from "@/components/public/cta";
import { faqs, serviceCategories } from "@/lib/content";

export function generateStaticParams() {
  return serviceCategories.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceCategories.find((item) => item.slug === slug);
  return { title: service?.name ?? "Service" };
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<div className="container-shell py-24" role="status">Loading service information…</div>}>
      <ServicePageContent params={params} />
    </Suspense>
  );
}

async function ServicePageContent({
  params,
}: {
  params: PageProps<"/services/[slug]">["params"];
}) {
  const { slug } = await params;
  const service = serviceCategories.find((item) => item.slug === slug);
  if (!service) notFound();

  const related = serviceCategories.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Service" title={service.name} description={service.description} />
      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <p className="eyebrow">Service information</p>
            <h2 className="mt-5 text-3xl font-semibold">How this area can support your business</h2>
            <p className="mt-5 max-w-3xl leading-8 text-muted-foreground">
              Sterling & CO can discuss this service area and help establish the scope of work required. Specific deliverables, timing and fees must be confirmed as part of an individual enquiry.
            </p>
            <ul className={`mt-8 grid gap-3 ${service.items.length > 5 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
              {service.items.map((item) => (
                <li key={item} className="rounded-lg border border-border bg-card px-5 py-4 text-sm">{item}</li>
              ))}
            </ul>
          </div>
          <aside className="card-surface h-fit p-5 sm:p-6">
            <p className="eyebrow">Related services</p>
            <div className="mt-5 flex flex-col gap-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`} className="text-sm font-medium text-muted-foreground hover:text-accent-strong">{item.name}</Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
      <section className="border-y border-border bg-secondary/40 py-16">
        <div className="container-shell">
          <p className="eyebrow">FAQs</p>
          <div className="mt-6 divide-y divide-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="py-5">
                <summary className="cursor-pointer list-none font-semibold">{faq.question}</summary>
                <p className="mt-3 text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}

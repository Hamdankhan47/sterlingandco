import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/public/page-hero";

const resources: Record<string, { title: string; category: string; excerpt: string }> = {
  "welcome-to-sterling-co": { title: "Welcome to Sterling & CO", category: "Company News", excerpt: "[Draft company announcement. Publish only after approved copy is supplied.]" },
  "business-records-guide": { title: "A practical guide to organised business records", category: "Business Guides", excerpt: "[Content placeholder. Add an approved practical guide before publication.]" },
  "tax-update-placeholder": { title: "Tax update", category: "Tax Updates", excerpt: "[No tax update is published here until verified by a suitably qualified reviewer.]" },
};

export function generateStaticParams() {
  return Object.keys(resources).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: resources[slug]?.title ?? "Resource" };
}

export default function ResourcePage({ params }: PageProps<"/resources/[slug]">) {
  return (
    <Suspense fallback={<div className="container-shell py-24" role="status">Loading resource…</div>}>
      <ResourcePageContent params={params} />
    </Suspense>
  );
}

async function ResourcePageContent({
  params,
}: {
  params: PageProps<"/resources/[slug]">["params"];
}) {
  const { slug } = await params;
  const resource = resources[slug];
  if (!resource) notFound();

  return (
    <>
      <PageHero eyebrow={resource.category} title={resource.title} description="Resource preview" />
      <section className="section-space">
        <article className="container-shell max-w-4xl">
          <p className="text-xs text-muted-foreground">Publication date: [To be supplied]</p>
          <p className="mt-8 text-lg leading-8 text-muted-foreground">{resource.excerpt}</p>
          <p className="mt-8 rounded-lg border border-border bg-card p-5 text-sm text-muted-foreground">
            Author: [Placeholder] · Download type: [Direct or gated, configured by an administrator]
          </p>
        </article>
      </section>
    </>
  );
}

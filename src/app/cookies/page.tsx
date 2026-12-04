import { PageHero } from "@/components/public/page-hero";

export default function CookiesPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Cookie Notice" description="A working placeholder until the approved cookie configuration is supplied." />
      <section className="section-space">
        <div className="container-shell max-w-4xl space-y-8 text-muted-foreground">
          <p>[Publication placeholder — list essential and optional technologies, purposes and consent settings.]</p>
          <p>This website must not claim cookie consent is implemented until the configuration and consent mechanism are complete.</p>
        </div>
      </section>
    </>
  );
}

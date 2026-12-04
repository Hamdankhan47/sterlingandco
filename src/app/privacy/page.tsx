import { PageHero } from "@/components/public/page-hero";

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Notice" description="A working placeholder until the approved privacy information is supplied." />
      <section className="section-space">
        <div className="container-shell max-w-4xl space-y-8 text-muted-foreground">
          <p>[Publication placeholder — data controller, lawful basis, retention periods, subject rights and contact details must be confirmed.]</p>
          <p>Enquiry information should be collected only for the stated purpose, handled securely and retained for an approved period.</p>
        </div>
      </section>
    </>
  );
}

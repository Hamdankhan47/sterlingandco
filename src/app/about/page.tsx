import { PageHero } from "@/components/public/page-hero";
import { ConsultationCta } from "@/components/public/cta";

const principles = [
  ["Team", "[Staff names, photographs and biographies to be supplied]"],
  ["Qualified Expertise", "The firm includes an ACCA-qualified accountant. This describes the individual and not ACCA registration or accreditation of the firm."],
  ["Commitment", "Professional communication, clear requirements and careful handling of client information are central to the way we approach work."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Practical accounting with an approachable perspective."
        description="Learn about Sterling & CO and the principles behind our accounting and business support."
      />
      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Company Background</p>
            <h2 className="section-heading mt-5">Accounting support, made clear.</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              Sterling & CO is a UK accounting firm providing accounting and business-related services to limited companies nationwide. The exact establishment year is [to be verified before publication].
            </p>
          </div>
          <div className="border-l border-accent pl-6 sm:pl-8">
            <p className="eyebrow">Our Approach</p>
            <p className="mt-5 leading-8 text-muted-foreground">
              We aim to make financial information clear and usable, support organised record keeping and provide a professional route for businesses to discuss their accounting and compliance requirements.
            </p>
          </div>
        </div>
      </section>
      <section className="border-y border-border bg-secondary/40 py-16">
        <div className="container-shell grid items-start gap-3 md:grid-cols-3">
          {principles.map(([title, description]) => (
            <div key={title} className="card-surface p-5 sm:p-6">
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}

import { PageHero } from "@/components/public/page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Tell us what your business needs." description="Request a consultation or make a general enquiry. Remote and in-person meetings can be discussed." />
      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
            <div className="card-surface p-5 sm:col-span-2 sm:p-6">
              <p className="eyebrow">Office</p>
              <p className="mt-4 leading-7 text-muted-foreground">
                Pegasus Court<br />Second Floor, Suite 1<br />27 Herschel Street<br />Slough, England<br />SL1 1PA, United Kingdom
              </p>
            </div>
            <div className="card-surface p-5 sm:p-6">
              <p className="eyebrow">Office Hours</p>
              <p className="mt-4 text-sm text-muted-foreground">Monday–Friday, 9:00 AM–5:00 PM</p>
            </div>
            <div className="card-surface p-5 sm:p-6">
              <p className="eyebrow">Contact Details</p>
              <p className="mt-4 text-sm text-muted-foreground">Phone: [Placeholder]<br />Email: [Placeholder]</p>
            </div>
            <div className="card-surface flex min-h-40 flex-col justify-between p-5 sm:col-span-2">
              <p className="text-xs text-muted-foreground">Interactive map placeholder</p>
              <p className="mt-3 text-sm">Pegasus Court, 27 Herschel Street, Slough</p>
            </div>
          </aside>
          <div>
            <h2 className="text-2xl font-semibold">General enquiry</h2>
            <div className="card-surface mt-6 p-5 sm:p-8"><EnquiryForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}

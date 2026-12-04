import Link from "next/link";
import { AtSign, BriefcaseBusiness, Camera, X as XIcon } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const services = [
  ["Accounting", "/services/accounting"],
  ["Advisory", "/services/advisory"],
  ["Bookkeeping", "/services/bookkeeping"],
  ["Payroll", "/services/payroll"],
  ["Tax & Compliance", "/services/tax-and-compliance"],
];

const socialLinks = [
  { label: "LinkedIn", icon: BriefcaseBusiness },
  { label: "Facebook", icon: AtSign },
  { label: "Instagram", icon: Camera },
  { label: "X", icon: XIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">
            Practical accounting and business support for UK businesses.
          </p>
          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            Pegasus Court, Second Floor, Suite 1<br />
            27 Herschel Street, Slough, England, SL1 1PA
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Services</h2>
          <div className="mt-5 flex flex-col gap-3">
            {services.map(([label, href]) => (
              <Link key={href} href={href} className="link-underline w-fit text-sm text-muted-foreground">{label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Explore</h2>
          <div className="mt-5 flex flex-col gap-3">
            <Link href="/about" className="link-underline w-fit text-sm text-muted-foreground">About Us</Link>
            <Link href="/industries" className="link-underline w-fit text-sm text-muted-foreground">Industries</Link>
            <Link href="/resources" className="link-underline w-fit text-sm text-muted-foreground">Resources</Link>
            <Link href="/contact" className="link-underline w-fit text-sm text-muted-foreground">Contact Us</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Connect</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
            {socialLinks.map(({ label, icon: Icon }) => (
              <div key={label} className="social-link-pending flex items-center gap-2" aria-label={`${label} profile link not provided`}>
                <Icon className="size-4" aria-hidden="true" />
                <span>{label}</span>
                <span className="ml-auto text-xs">Link pending</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-shell flex flex-col gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Sterling &amp; CO. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="link-underline">Privacy</Link>
            <Link href="/cookies" className="link-underline">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

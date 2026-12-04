"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { serviceCategories } from "@/lib/content";

const navigation = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Services", "/services"],
  ["Industries", "/industries"],
  ["Resources", "/resources"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "border-b border-border/70 bg-background/95 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-shell flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-4 lg:flex 2xl:gap-6" aria-label="Main navigation">
          {navigation.map(([label, href]) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
            if (href === "/services") {
              return (
                <details
                  key={href}
                  className="nav-dropdown group relative"
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") event.currentTarget.open = false;
                  }}
                  onBlur={(event) => {
                    const nextTarget = event.relatedTarget;
                    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                      event.currentTarget.open = false;
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      event.currentTarget.open = false;
                      event.currentTarget.querySelector("summary")?.focus();
                    }
                  }}
                >
                  <summary
                    className={`nav-underline flex items-center gap-1 whitespace-nowrap text-sm transition hover:text-accent-strong ${
                      active ? "is-current font-semibold text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {label}
                    <ChevronDown className="nav-dropdown-icon size-4 transition-transform" />
                  </summary>
                  <div className="absolute left-0 top-full z-50 w-64 pt-3">
                    <div className="max-h-[min(70vh,30rem)] overflow-y-auto rounded-xl border border-border bg-background p-2 shadow-xl">
                      <Link
                        href="/services"
                        aria-current={pathname === "/services" ? "page" : undefined}
                        onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                        className="dropdown-link block rounded-lg px-3 py-2 text-sm font-semibold"
                      >
                        All services
                      </Link>
                      <div className="my-1 border-t border-border" />
                      {serviceCategories.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}
                          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                          className="dropdown-link block rounded-lg px-3 py-2 text-sm text-muted-foreground"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </details>
              );
            }
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`nav-underline whitespace-nowrap text-sm transition hover:text-accent-strong ${
                  active ? "is-current font-semibold text-foreground" : "text-muted-foreground"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden h-10 items-center whitespace-nowrap rounded-full border border-accent bg-accent px-5 text-sm font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:flex"
          >
            Book a Consultation
          </Link>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-border lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-border bg-background px-5 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="container-shell flex flex-col gap-1 px-0">
            {navigation.map(([label, href]) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
              if (href === "/services") {
                return (
                  <details key={href} className="nav-dropdown group px-3 py-1" open={active}>
                    <summary className={`flex items-center justify-between py-2 text-sm ${active ? "font-semibold text-accent-strong" : ""}`}>
                      {label}
                      <ChevronDown className="nav-dropdown-icon size-4 transition-transform" />
                    </summary>
                    <div className="flex flex-col border-l border-border pl-3">
                      <Link
                        href="/services"
                        aria-current={pathname === "/services" ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className="dropdown-link rounded-lg px-3 py-2 text-sm"
                      >
                        All services
                      </Link>
                      {serviceCategories.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className="dropdown-link rounded-lg px-3 py-2 text-sm text-muted-foreground"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </details>
                );
              }
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`link-underline px-3 py-3 text-sm hover:bg-muted ${
                    active ? "font-semibold text-accent-strong" : ""
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <Link href="/contact" onClick={() => setOpen(false)} className="mt-3 rounded-md bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-foreground transition-all duration-300 hover:brightness-105">
              Book a Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

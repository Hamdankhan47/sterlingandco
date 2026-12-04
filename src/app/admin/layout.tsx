import type { ReactNode } from "react";
import Link from "next/link";

const modules = [
  ["Overview", "/admin"],
  ["Enquiries", "/admin/enquiries"],
  ["Services", "/admin/services"],
  ["Industries", "/admin/industries"],
  ["Resources", "/admin/resources"],
  ["Media", "/admin/media"],
  ["Users", "/admin/users"],
  ["Settings", "/admin/settings"],
  ["Audit Logs", "/admin/audit"],
] as const;

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="pt-20">
      <div className="container-shell grid min-h-[70vh] gap-8 py-10 lg:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-xl border border-border bg-card p-3 lg:sticky lg:top-28">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-accent-strong">Administration</p>
          <nav className="mt-2 flex flex-col" aria-label="Admin navigation">
            {modules.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}

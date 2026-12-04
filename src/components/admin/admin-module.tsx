import type { Permission } from "@/lib/permissions";

export function AdminModule({
  title,
  description,
  permission,
  items,
}: {
  title: string;
  description: string;
  permission: Permission;
  items: string[];
}) {
  return (
    <section>
      <p className="eyebrow">Admin Module</p>
      <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item} className="rounded-lg border border-border bg-card px-5 py-4 text-sm">{item}</div>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Required server permission: <code>{permission}</code>. No live operations are enabled until authentication and database configuration are complete.
      </p>
    </section>
  );
}

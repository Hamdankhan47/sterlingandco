export default function AdminPlaceholderPage() {
  const configured =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

  return (
    <>
      <div className="mb-8">
        <p className="eyebrow">Overview</p>
        <h1 className="mt-3 text-3xl font-semibold">Administration dashboard</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {["Total enquiries", "New enquiries", "Published content", "Upcoming follow-ups"].map((label) => (
          <div key={label} className="rounded-xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-5 text-3xl font-semibold">—</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-border bg-card p-6">
        <p className="text-sm font-semibold">
          Configuration status: {configured ? "Supabase public configuration detected" : "Supabase credentials missing"}
        </p>
        <p className="mt-3 leading-7 text-muted-foreground">
          Empty analytics are intentional until authenticated database access is configured. This does not represent live business data.
        </p>
      </div>
    </>
  );
}

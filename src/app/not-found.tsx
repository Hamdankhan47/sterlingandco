import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-shell py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold">Page not found</h1>
      <p className="mt-4 text-muted-foreground">The page you requested does not exist or is no longer published.</p>
      <Link href="/" className="mt-7 inline-flex h-11 items-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground">Return home</Link>
    </section>
  );
}

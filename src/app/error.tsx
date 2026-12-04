"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container-shell py-32 text-center">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="mt-4 text-4xl font-semibold">This page could not be displayed.</h1>
      <button type="button" onClick={reset} className="mt-7 h-11 rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground">
        Try again
      </button>
    </section>
  );
}

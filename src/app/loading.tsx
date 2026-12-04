export default function Loading() {
  return (
    <div className="container-shell py-32" role="status" aria-label="Loading">
      <div className="h-3 w-32 animate-pulse rounded bg-muted" />
      <div className="mt-6 h-10 max-w-xl animate-pulse rounded bg-muted" />
      <div className="mt-4 h-24 max-w-2xl animate-pulse rounded bg-muted" />
    </div>
  );
}

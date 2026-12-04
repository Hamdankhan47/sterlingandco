import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="Sterling & CO home">
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-accent/50 bg-accent/10 font-display text-2xl text-accent-strong transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
        S
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-xl tracking-tight text-foreground">
            Sterling <span className="font-sans text-xs font-semibold tracking-[0.16em] text-accent-strong">&amp; CO</span>
          </span>
          <span className="mt-1 block text-[0.58rem] font-semibold tracking-[0.18em] text-muted-foreground">
            ACCOUNTANTS &amp; BUSINESS ADVISORS
          </span>
        </span>
      )}
    </Link>
  );
}

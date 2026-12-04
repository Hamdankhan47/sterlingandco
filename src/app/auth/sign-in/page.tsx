"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";

export default function SignInPage() {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError("Supabase authentication is not configured.");
      return;
    }
    setSubmitting(true);
    setError("");
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    });
    if (signInError) {
      setError("Sign-in failed. Check your email and password.");
    } else {
      router.push("/admin");
    }
    setSubmitting(false);
  }

  return (
    <section className="container-shell flex min-h-[70vh] items-center justify-center py-28">
      <div className="w-full max-w-md border-y border-border bg-card px-7 py-8">
        <p className="eyebrow">Administration</p>
        <h1 className="mt-3 text-3xl font-semibold">Sign in</h1>
        <form onSubmit={onSubmit} className="mt-7 grid gap-5">
          <label className="text-sm font-medium">
            Email
            <input name="email" type="email" required autoComplete="email" className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3" />
          </label>
          <label className="text-sm font-medium">
            Password
            <input name="password" type="password" required autoComplete="current-password" className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3" />
          </label>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <button type="submit" disabled={submitting} className="h-11 rounded-md bg-accent text-sm font-semibold text-accent-foreground disabled:opacity-60">
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <div className="mt-5 flex justify-between gap-4 text-sm">
          <Link href="/auth/recover" className="text-accent-strong">Forgot password?</Link>
          <button type="button" disabled className="text-muted-foreground" title="Microsoft Entra configuration required">
            Microsoft sign-in
          </button>
        </div>
      </div>
    </section>
  );
}

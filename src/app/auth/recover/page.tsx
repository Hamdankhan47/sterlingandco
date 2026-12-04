"use client";

import { FormEvent, useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";

export default function RecoverPage() {
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setMessage("Password recovery is not configured.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const redirectTo = `${window.location.origin}/auth/recover`;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    setMessage(error ? "Recovery could not be requested." : "If that account exists, a recovery email will be sent.");
  }

  return (
    <section className="container-shell flex min-h-[70vh] items-center justify-center py-28">
      <div className="w-full max-w-md border-y border-border bg-card px-7 py-8">
        <p className="eyebrow">Account Recovery</p>
        <h1 className="mt-3 text-3xl font-semibold">Reset password</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Password recovery requires Supabase Auth configuration and an approved redirect URL.
        </p>
        {message && <p className="mt-4 text-sm">{message}</p>}
        <form onSubmit={onSubmit} className="mt-7 grid gap-5">
          <label className="text-sm font-medium">
            Email
            <input name="email" type="email" required className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3" />
          </label>
          <button type="submit" className="h-11 rounded-md bg-accent text-sm font-semibold text-accent-foreground">Request recovery</button>
        </form>
      </div>
    </section>
  );
}

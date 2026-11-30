"use client";
import { useState } from "react";
import Link from "next/link";
import { Layers3 } from "lucide-react";
import { Card, Field } from "./ui/primitives";
import { Button } from "./ui/button";

export function AuthForm({ mode, configured }: {
  mode: "login" | "signup";
  configured: boolean;
}) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    if (mode === "signup" && form.get("password") !== form.get("confirmPassword")) {
      setMessage("Passwords do not match.");
      return;
    }
    form.delete("confirmPassword");
    form.set("action", mode);
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/auth", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed.");
      if (data.redirect !== "/workspace") throw new Error("A session could not be established.");
      location.assign(data.redirect);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Card className="auth-wrap">
      <Link href="/" className="brand"><span className="brand-mark"><Layers3 size={20} /></span>Karmayogi Nexus</Link>
      <h1>{mode === "signup" ? "Create your learner account" : "Sign in to Karmayogi Nexus"}</h1>
      <p>{configured ? "Use your email and password. Administrator and trainer access is assigned separately." : "Authentication is temporarily unavailable. Contact your administrator."}</p>
      <form onSubmit={submit}>
        {mode === "signup" && <Field label="Display name"><input name="name" autoComplete="name" required minLength={2} maxLength={100} /></Field>}
        <Field label="Email address"><input name="email" type="email" autoComplete="username" required maxLength={254} /></Field>
        <Field label="Password" hint={mode === "signup" ? "At least 12 characters." : undefined}><input name="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} required minLength={mode === "signup" ? 12 : 1} maxLength={128} /></Field>
        {mode === "signup" && <Field label="Confirm password"><input name="confirmPassword" type="password" autoComplete="new-password" required minLength={12} maxLength={128} /></Field>}
        <Button disabled={busy || !configured}>{busy ? "Working…" : mode === "signup" ? "Create account" : "Sign in"}</Button>
      </form>
      {message && <p role="status" className="feedback">{message}</p>}
      <div className="auth-links">
        <Link className="text-link" href={mode === "signup" ? "/login" : "/signup"}>{mode === "signup" ? "Back to sign in" : "Create an account"}</Link>
        <Link className="text-link" href="/demo/dashboard">Explore isolated demonstration →</Link>
      </div>
      <p>For password recovery, contact your authorized administrator. Email ownership is not verified by this registration flow.</p>
      <p>Independent platform. No government endorsement.</p>
    </Card>
  );
}

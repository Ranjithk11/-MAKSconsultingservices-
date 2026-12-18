"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fieldClass = "h-12 rounded-sm bg-background px-3";

export function AccountForm({ mode }: { mode: "login" | "register" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch(mode === "register" ? "/api/register" : "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "register" ? { name, email, password } : { email, password },
        ),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string; name?: string };
      if (!response.ok || !data.ok) {
        setError(data.error ?? "That did not go through.");
        return;
      }
      setDone(data.name ?? "there");
    } catch {
      setError("The desk could not be reached. Check the connection and try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="border border-border p-6 sm:p-8" role="status">
        <p className="text-[0.72rem] uppercase tracking-[0.22em] text-brass">
          {mode === "register" ? "Account created" : "Signed in"}
        </p>
        <h2 className="mt-3 font-heading text-4xl tracking-tight">Welcome, {done}.</h2>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          You are signed in on this browser. Choose a service when you are ready.
        </p>
        <Link href="/services" className="mt-8 inline-block text-sm underline decoration-brass underline-offset-4">
          See the services
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-border p-6 sm:p-8" noValidate>
      <div className="grid gap-5">
        {mode === "register" ? (
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={fieldClass}
              required
            />
          </div>
        ) : null}
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === "register" ? "new-password" : "current-password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={fieldClass}
            minLength={mode === "register" ? 8 : 1}
            required
          />
          {mode === "register" ? (
            <p className="text-xs text-muted-foreground">At least 8 characters.</p>
          ) : null}
        </div>
        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="xl" disabled={pending}>
          {pending ? "Please wait…" : mode === "register" ? "Create account" : "Log in"}
        </Button>
        <p className="text-sm text-muted-foreground">
          {mode === "register" ? (
            <>
              Already registered?{" "}
              <Link href="/login" className="underline decoration-brass underline-offset-4">
                Log in
              </Link>
            </>
          ) : (
            <>
              New here?{" "}
              <Link href="/register" className="underline decoration-brass underline-offset-4">
                Register
              </Link>
            </>
          )}
        </p>
      </div>
    </form>
  );
}

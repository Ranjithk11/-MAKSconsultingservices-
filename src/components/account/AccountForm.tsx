"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { offerings } from "@/content/offerings";
import { cn } from "@/lib/utils";

const fieldClass = "h-12 rounded-sm bg-background px-3";

export function AccountForm({ mode }: { mode: "login" | "register" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [sent, setSent] = useState({ email: "", phone: "", service: "" });
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (mode === "register" && !phone.trim()) {
      setError("Enter a mobile number.");
      return;
    }
    if (mode === "register" && !service) {
      setError("Choose the service you are referring.");
      return;
    }
    setPending(true);
    try {
      const response = await fetch(mode === "register" ? "/api/register" : "/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "register" ? { name, email, phone, service, password } : { email, password },
        ),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        name?: string;
        email?: string;
        phone?: string;
        service?: string;
        whatsappUrl?: string;
      };
      if (!response.ok || !data.ok) {
        setError(data.error ?? "That did not go through.");
        return;
      }
      setDone(data.name ?? "there");
      if (mode === "register" && data.whatsappUrl) {
        setWhatsappUrl(data.whatsappUrl);
        setSent({
          email: data.email ?? email,
          phone: data.phone ?? phone,
          service: data.service ?? service,
        });
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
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
        {mode === "register" ? (
          <>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              WhatsApp opens with your registration details. Send that message so the desk receives them.
            </p>
            <dl className="mt-5 grid gap-2 text-sm leading-6">
              <div>
                <dt className="text-muted-foreground">Email</dt>
                <dd>{sent.email}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Mobile</dt>
                <dd>{sent.phone}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Service</dt>
                <dd>{sent.service}</dd>
              </div>
            </dl>
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-12 items-center rounded-sm bg-[#071426] px-5 text-sm text-white"
              >
                Send details on WhatsApp
              </a>
            ) : null}
          </>
        ) : (
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            You are signed in on this browser. Choose a service when you are ready.
          </p>
        )}
        <Link href="/services" className="mt-8 block text-sm underline decoration-brass underline-offset-4">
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
        {mode === "register" ? (
          <>
            <div className="grid gap-2">
              <Label htmlFor="phone">Mobile number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className={fieldClass}
                required
              />
            </div>
            <fieldset className="grid gap-2">
              <legend className="text-sm font-medium">Service you are referring</legend>
              <p className="text-xs text-muted-foreground">Choose one of the eight services.</p>
              <div className="mt-1 grid gap-2">
                {offerings.map((offering) => (
                  <label
                    key={offering.slug}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 border px-3 py-3 text-sm leading-5",
                      service === offering.slug
                        ? "border-[#0e7c86] bg-[#0e7c86]/8"
                        : "border-border bg-background",
                    )}
                  >
                    <input
                      type="radio"
                      name="service"
                      value={offering.slug}
                      checked={service === offering.slug}
                      onChange={() => setService(offering.slug)}
                      className="mt-1 accent-[#0e7c86]"
                      required
                    />
                    <span>
                      <span className="mr-2 text-[#0e7c86]">{offering.index}</span>
                      {offering.name}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        ) : null}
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

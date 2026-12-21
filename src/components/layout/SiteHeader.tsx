"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { offerings } from "@/content/offerings";
import { joinWhatsAppHref, nav, studio } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="h-1 bg-gradient-to-r from-[#071426] via-[#0e7c86] to-[#3ec6d4]" />
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-8">
        <Link href="/" className="block min-w-0 shrink" aria-label={studio.name}>
          <Logo priority className="h-10 w-auto sm:h-14 lg:h-16" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-sm tracking-wide",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/login"
            aria-current={pathname === "/login" ? "page" : undefined}
            className="px-1 text-sm tracking-wide text-foreground"
          >
            Login
          </Link>
          <Link
            href="/register"
            aria-current={pathname === "/register" ? "page" : undefined}
            className={cn(buttonVariants({ size: "lg" }), "h-9 px-3 text-sm sm:h-10 sm:px-4")}
          >
            Register
          </Link>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
              className="inline-flex h-9 w-9 items-center justify-center lg:hidden"
              aria-label="Open the menu"
            >
              <Menu className="size-5" />
            </DialogTrigger>
            <DialogContent className="top-0 left-0 h-dvh w-screen max-w-none translate-x-0 translate-y-0 overflow-y-auto rounded-none p-6 sm:max-w-none sm:p-8">
              <DialogTitle>
                <Logo className="h-14 w-auto" />
              </DialogTitle>
              <nav className="mt-8 flex flex-col gap-4" aria-label="Mobile">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="font-heading text-3xl tracking-tight sm:text-4xl"
                >
                  Home
                </Link>
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-heading text-3xl tracking-tight sm:text-4xl"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="font-heading text-3xl tracking-tight sm:text-4xl"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="font-heading text-3xl tracking-tight sm:text-4xl"
                >
                  Register
                </Link>
                <p className="mt-4 text-[0.72rem] uppercase tracking-[0.22em] text-brass">Each service</p>
                {offerings.map((offering) => (
                  <Link
                    key={offering.slug}
                    href={`/services/${offering.slug}`}
                    onClick={() => setOpen(false)}
                    className="font-heading text-xl tracking-tight sm:text-2xl"
                  >
                    {offering.index} {offering.name}
                  </Link>
                ))}
                <a
                  href={joinWhatsAppHref()}
                  onClick={() => setOpen(false)}
                  className="mt-4 text-sm uppercase tracking-[0.18em] text-brass"
                >
                  Send MAKS on WhatsApp
                </a>
                <p className="mt-4 text-[0.72rem] uppercase tracking-[0.22em] text-brass">Follow US</p>
                <SocialLinks idPrefix="menu" onNavigate={() => setOpen(false)} />
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}

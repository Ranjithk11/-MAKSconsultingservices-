import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { offerings } from "@/content/offerings";
import { joinWhatsAppHref, studio } from "@/content/site";

const linkClass =
  "underline decoration-transparent underline-offset-4 transition hover:decoration-[#2ad4c2] hover:text-[#0c6e78]";

export function SiteFooter() {
  const [place, note] = studio.visit.split(". ");

  return (
    <footer className="border-t border-[#071a33]/10 bg-[#f4f7fb]">
      <Container className="py-12 sm:py-16">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left">
          <img
            src="/images/maknewlogo.png"
            alt=""
            width={1024}
            height={1024}
            className="h-auto w-24 shrink-0 sm:w-36"
          />
          <div className="max-w-xl">
            <p className="font-heading text-[1.45rem] leading-tight tracking-tight text-[#071a33] sm:text-4xl">
              {studio.scheme}
            </p>
            <p className="mt-2 text-sm tracking-wide text-[#0e7c86]">{studio.tagline}</p>
            <p className="mt-2 text-sm text-muted-foreground">{studio.motto}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          <section className="rounded-3xl border border-[#071a33]/8 bg-white p-5 shadow-[0_18px_40px_-32px_rgba(7,26,51,0.45)] sm:p-6 lg:col-span-3 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-brass">Visit</p>
            <p className="mt-4 text-sm leading-6 text-[#102033]">
              {place}
              {note ? (
                <>
                  <br />
                  {note.endsWith(".") ? note : `${note}.`}
                </>
              ) : null}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{studio.hours}</p>
            <a href={`tel:+${studio.phoneE164}`} className={`mt-4 block text-sm font-medium ${linkClass}`}>
              {studio.phoneDisplay}
            </a>
            <a
              href={`mailto:${studio.email}`}
              className={`mt-1 inline-block break-all text-sm ${linkClass}`}
            >
              {studio.email}
            </a>
          </section>

          <section className="rounded-3xl border border-[#071a33]/8 bg-white p-5 shadow-[0_18px_40px_-32px_rgba(7,26,51,0.45)] sm:p-6 lg:col-span-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-brass">Services</p>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {offerings.map((offering) => (
                <li key={offering.slug} className="border-b border-[#071a33]/8 last:border-b-0 sm:border-0">
                  <Link
                    href={`/services/${offering.slug}`}
                    className={`flex gap-3 py-2.5 text-sm leading-6 sm:py-1.5 ${linkClass}`}
                  >
                    <span className="w-7 shrink-0 text-[#0e7c86]">{offering.index}</span>
                    <span>{offering.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl bg-[#071426] p-5 text-white shadow-[0_18px_40px_-28px_rgba(7,26,51,0.55)] sm:p-6 lg:col-span-3 lg:bg-transparent lg:p-0 lg:text-[#102033] lg:shadow-none">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-[#7ee0ea] lg:text-brass">Join</p>
            <p className="mt-4 text-sm leading-6 text-white/75 lg:text-muted-foreground">
              Send the word MAKS on WhatsApp. A person answers.
            </p>
            <a
              href={joinWhatsAppHref()}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#2ad4c2] px-4 py-3 text-sm font-medium text-[#042033] hover:bg-[#5ae8d6] lg:w-auto lg:bg-[#071426] lg:px-4 lg:py-2.5 lg:text-white lg:hover:bg-[#0c3148]"
            >
              WhatsApp {studio.phoneDisplay}
            </a>
            <a
              href={studio.websiteUrl}
              className="mt-4 block text-center text-sm text-white/80 underline decoration-transparent underline-offset-4 hover:decoration-[#7ee0ea] lg:text-left lg:text-[#102033] lg:hover:text-[#0c6e78] lg:hover:decoration-brass"
            >
              {studio.website}
            </a>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#071a33]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-brass">Follow</p>
          <SocialLinks idPrefix="footer" />
        </div>
      </Container>
      <Container className="flex flex-col items-center gap-1 border-t border-[#071a33]/10 py-6 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
        <p>© 2026 {studio.name}</p>
        <p>{studio.city}</p>
      </Container>
    </footer>
  );
}

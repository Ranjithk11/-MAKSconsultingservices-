import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { BrandTitle, ServiceSubline } from "@/components/layout/BrandTitle";
import { Container } from "@/components/layout/Container";
import { joinWhatsAppHref, studio } from "@/content/site";
import { cn } from "@/lib/utils";

export function FirmHero() {
  return (
    <section className="bg-[#071426] text-white">
      <div className="relative">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/mobilebanner.png" />
          <img
            src="/images/maklog2.png"
            alt="Turning vision into sustainable growth. MAKS Business Consulting and Services LLP."
            width={2043}
            height={770}
            className="block h-auto w-full"
          />
        </picture>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[52%] bg-[linear-gradient(180deg,rgba(7,20,38,0.72)_0%,rgba(7,20,38,0.28)_58%,transparent_100%)] sm:hidden"
        />
        <div className="absolute inset-x-0 top-0 max-w-[16.75rem] px-6 pt-[13%] sm:flex sm:h-full sm:max-w-[52%] sm:flex-col sm:justify-center sm:px-[6.5%] sm:pt-0">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#9aecf4] sm:text-xs">
            Business consulting
            <br className="sm:hidden" /> and services
          </p>
          <p className="mt-3 font-heading text-[2rem] leading-[0.96] tracking-tight text-white drop-shadow-[0_8px_24px_rgba(7,20,38,0.35)] sm:mt-4 sm:text-5xl sm:leading-[0.95] sm:drop-shadow-none lg:text-6xl">
            Turning Vision
            <br />
            Into Sustainable
            <br />
            <span className="text-[#5ae8d6]">Growth.</span>
          </p>
          <p className="mt-4 text-[0.84rem] leading-6 text-white/90 sm:mt-5 sm:max-w-md sm:text-base sm:leading-7">
            We partner with organizations to solve complex challenges, unlock opportunities and build a
            future-ready business.
          </p>
          <Link
            href="/register"
            className="mt-5 inline-flex w-fit items-center rounded-full bg-[#2ad4c2] px-5 py-2.5 text-sm font-medium text-[#042033] shadow-[0_12px_28px_-14px_rgba(42,212,194,0.95)] hover:bg-[#5ae8d6] sm:mt-6"
          >
            Register now
          </Link>
        </div>
      </div>
      <Container className="py-12 sm:py-16 lg:py-20">
        <p className="text-[0.72rem] uppercase tracking-[0.28em] text-cyan-100/80">{studio.city}</p>
        <div className="mt-5">
          <BrandTitle />
        </div>
        <ServiceSubline />
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
          {studio.tagline} Each service has its own page.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/services"
            className={cn(buttonVariants({ size: "xl" }), "bg-white text-[#071426] hover:bg-white/90")}
          >
            Open the services
          </Link>
          <a
            href={joinWhatsAppHref()}
            className={cn(
              buttonVariants({ size: "xl", variant: "outline" }),
              "border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white",
            )}
          >
            WhatsApp {studio.phoneDisplay}
          </a>
        </div>
      </Container>
    </section>
  );
}

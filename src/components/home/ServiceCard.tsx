import Image from "next/image";
import Link from "next/link";
import type { Offering } from "@/content/offerings";

export function ServiceCard({ offering }: { offering: Offering }) {
  return (
    <Link
      href={`/services/${offering.slug}`}
      className="group relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-2xl shadow-[0_18px_40px_-28px_rgba(7,26,51,0.55)]"
    >
      <Image
        src={`/images/services/${offering.slug}.jpg`}
        alt=""
        fill
        sizes="(max-width: 767px) 84vw, (max-width: 1279px) 46vw, 560px"
        className="object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,38,0.18)_0%,rgba(7,20,38,0.42)_38%,rgba(7,20,38,0.78)_100%)]" />
      <div className="relative z-10 mt-auto bg-[#071426]/90 p-5 text-white sm:p-6">
        <p className="text-sm tracking-[0.16em] text-[#7ee0ea]">{offering.index}</p>
        <h3 className="mt-3 font-heading text-3xl leading-tight tracking-tight">{offering.name}</h3>
        <p className="mt-3 text-sm leading-6 text-white/75">{offering.short}</p>
        <p className="mt-3 text-sm leading-6 text-white">{offering.promise}</p>
        <span className="mt-5 inline-block text-sm underline decoration-[#2ad4c2] underline-offset-4">
          Read {offering.name.toLowerCase()}
        </span>
      </div>
    </Link>
  );
}

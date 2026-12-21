import { ServiceCard } from "@/components/home/ServiceCard";
import { ServiceSlider } from "@/components/home/ServiceSlider";
import { Container } from "@/components/layout/Container";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { offerings } from "@/content/offerings";

export function ServiceGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionLabel>The practice</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-heading text-4xl tracking-tight sm:text-5xl">
          Choose the page that matches the work.
        </h2>
        <ServiceSlider />
        <ul className="mt-12 hidden gap-4 md:grid md:grid-cols-2">
          {offerings.map((offering) => (
            <li key={offering.slug}>
              <ServiceCard offering={offering} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

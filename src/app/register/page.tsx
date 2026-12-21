import type { Metadata } from "next";
import { AccountForm } from "@/components/account/AccountForm";
import { Container } from "@/components/layout/Container";
import { SectionLabel } from "@/components/layout/SectionLabel";
import { studio } from "@/content/site";

export const metadata: Metadata = {
  title: "Register",
  description: `Create an account with ${studio.scheme}.`,
};

export default function RegisterPage() {
  return (
    <Container className="py-14 sm:py-16 lg:py-24">
      <SectionLabel>Account</SectionLabel>
      <h1 className="mt-4 max-w-xl font-heading text-4xl tracking-tight sm:text-6xl">Register</h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
        Create an account with your mobile number and the service you are referring. WhatsApp then opens with those details, ready to send to the desk.
      </p>
      <div className="mt-10 max-w-lg">
        <AccountForm mode="register" />
      </div>
    </Container>
  );
}

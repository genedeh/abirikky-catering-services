import type { Metadata } from "next";

import { ContactPageView } from "@/views/contact/ContactPageView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Abirikky for catering, events, office meals, and custom menu planning.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Abirikky Catering",
    description:
      "Talk with Abirikky about weddings, celebrations, corporate catering, and home delivery.",
    url: "/contact",
    type: "website",
  },
};

type ContactPageProps = {
  searchParams: Promise<{
    message?: string | string[];
    service?: string | string[];
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const requestedMessage = Array.isArray(params.message)
    ? params.message[0]
    : params.message;
  const requestedService = Array.isArray(params.service)
    ? params.service[0]
    : params.service;

  return (
    <ContactPageView
      requestedMessage={requestedMessage}
      requestedService={requestedService}
    />
  );
}

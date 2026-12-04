import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { menuItems, menuItemsBySlug } from "@/constants/menuData";
import { getSiteUrl, serializeJsonLd } from "@/utils/siteUrl";
import {
  normalizeWhatsAppPhone,
  WHATSAPP_ORDER_PHONE,
} from "@/utils/whatsappOrder";

type MenuItemPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return menuItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: MenuItemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = menuItemsBySlug[slug];

  if (!item) {
    return {
      title: "Menu item not found",
      description: "This Abirikky menu item is not available.",
    };
  }

  const description = getMenuDescription(item.name, item.category);
  const title = `${item.name} | ${item.category}`;
  const canonical = `/menu/${item.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Abirikky Catering`,
      description,
      url: canonical,
      type: "website",
      images: [{ url: item.image, alt: item.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Abirikky Catering`,
      description,
      images: [item.image],
    },
  };
}

export default async function MenuItemPage({ params }: MenuItemPageProps) {
  const { slug } = await params;
  const item = menuItemsBySlug[slug];

  if (!item) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const description = getMenuDescription(item.name, item.category);
  const pageUrl = `${siteUrl}/menu/${item.slug}`;
  const menuItemSchema = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    description,
    image: `${siteUrl}${item.image}`,
    url: pageUrl,
    inMenu: `${siteUrl}/#menu`,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Menu",
        item: `${siteUrl}/#menu`,
      },
      { "@type": "ListItem", position: 3, name: item.name, item: pageUrl },
    ],
  };
  const phone = normalizeWhatsAppPhone(WHATSAPP_ORDER_PHONE);
  const message = `Hello Abirikky, I would like to ask about ${item.name} from the ${item.category} menu. Please share today's portion options and availability.`;
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden pt-nav-h">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(menuItemSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-36 h-96 w-96 rounded-full bg-gold-500/[0.10] blur-[110px]"
      />

      <article className="relative mx-auto grid w-full max-w-container items-center gap-10 px-container-x py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="relative isolate mx-auto aspect-[4/3] w-full max-w-2xl lg:order-2">
          <span
            aria-hidden="true"
            className="absolute bottom-[2%] right-0 top-[14%] w-[80%] bg-gold-500/90"
          />
          <div className="absolute bottom-[8%] left-0 right-[8%] top-0 z-10 flex items-center justify-center overflow-visible bg-transparent">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="relative z-raised lg:order-1">
          <Link
            href="/#menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-gold-400 underline decoration-gold-500/40 underline-offset-4 transition-colors hover:text-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to the menu
          </Link>
          <p className="mt-9 text-lg font-semibold text-gold-500 sm:text-xl">
            {item.category} / <span className="text-green-500">Abirikky</span>
          </p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            {item.name}
          </h1>
          <p className="mt-6 max-w-xl text-base font-medium leading-8 text-white/70 sm:text-lg">
            {description}
          </p>
          <p className="mt-4 text-sm font-semibold text-white/45">
            Portion options and availability vary by order. Ask us for today&apos;s details.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-gold-500 px-7 py-4 text-sm font-black text-charcoal-900 transition-colors hover:bg-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Ask about this dish
          </a>
        </div>
      </article>
    </main>
  );
}

function getMenuDescription(name: string, category: string) {
  const descriptions: Record<string, string> = {
    Rice: `${name} is prepared fresh by Abirikky for home orders and catered gatherings. Ask about portion options, serving sizes, and availability for your date.`,
    Swallow: `${name} is a Nigerian staple from the Abirikky menu, ready to pair with a favourite soup. Ask about portion options and availability for your order.`,
    Intercontinental: `${name} is an intercontinental favourite prepared by Abirikky for meals and events. Ask about portion options and availability.`,
    Soups: `${name} is prepared for a comforting Nigerian meal. Ask Abirikky about the day's availability and suitable swallow pairings.`,
    Protein: `${name} is a seasoned protein option from the Abirikky menu. Ask about portion options and availability for your meal or event.`,
    Others: `${name} is available as an extra for a meal, event, or sharing spread. Ask Abirikky about portion options and availability.`,
  };

  return descriptions[category] ?? `${name} is available from the Abirikky menu. Ask us about portion options and availability.`;
}

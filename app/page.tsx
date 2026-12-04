import { HeroSection } from "@/views/home/HeroSection";
import { AboutSection } from "@/views/home/AboutSection";
import { MenuSection } from "@/views/home/MenuSection";
import { ServicesSection } from "@/views/home/ServicesSection";
import { BlogPreviewSection } from "@/views/home/BlogPreviewSection";
import { GalleryCtaSection } from "@/views/home/GalleryCtaSection";
import { BUSINESS_ADDRESS, GOOGLE_BUSINESS_PROFILE_URL } from "@/constants/businessInfo";
import { getSiteUrl, serializeJsonLd } from "@/utils/siteUrl";
import { WHATSAPP_ORDER_PHONE } from "@/utils/whatsappOrder";

const siteUrl = getSiteUrl();
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Caterer",
  name: "Abirikky Catering",
  url: siteUrl,
  sameAs: [
    GOOGLE_BUSINESS_PROFILE_URL,
    "https://www.instagram.com/abirikky_cateringservice/",
    "https://www.tiktok.com/@abirikky",
  ],
  hasMap: GOOGLE_BUSINESS_PROFILE_URL,
  address: {
    "@type": "PostalAddress",
    ...BUSINESS_ADDRESS,
  },
  telephone: `+${WHATSAPP_ORDER_PHONE}`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${WHATSAPP_ORDER_PHONE}`,
    contactType: "customer service",
  },
  description:
    "Nigerian catering for weddings, corporate events, celebrations, and home delivery.",
  logo: `${siteUrl}/logoFull.webp`,
  image: `${siteUrl}/hero/heroImage1.webp`,
  servesCuisine: ["Nigerian", "Intercontinental"],
  menu: `${siteUrl}/#menu`,
};

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(businessSchema) }}
      />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <ServicesSection />
      <BlogPreviewSection />
      <GalleryCtaSection />
    </main>
  );
}

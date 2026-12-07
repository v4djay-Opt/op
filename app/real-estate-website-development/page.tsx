import type { Metadata } from "next";
import { CampaignPage } from "@/components/real-estate-campaign/CampaignPage";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import { PRICING_PACKAGES } from "@/lib/data/real-estate-pricing";
import { realEstateFaqs } from "@/lib/data/real-estate-faqs";

const PATH = "/real-estate-website-development";
const TITLE =
  "Real Estate Website Development Company in India | Starting ₹9,999 | Optimax Studio";
const DESCRIPTION =
  "Get a professional real estate website for brokers, channel partners, builders and developers. Packages starting at ₹9,999. Explore our portfolio and get a free consultation.";

export const metadata: Metadata = {
  /* absolute bypasses the root "%s | Optimax Studio" template — TITLE is exact */
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Real Estate Website Development",
    "Real Estate Website Design",
    "Real Estate Website Development Company",
    "Real Estate Broker Website",
    "Property Dealer Website Design",
    "Builder Website Development",
    "Channel Partner Website",
    "Property Listing Website Development",
    "Real Estate Landing Page Design",
    "Real Estate Website Design India",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    locale: "en_IN",
    images: [
      {
        url: "/industries/real-estate-2.jpg",
        width: 1536,
        height: 1024,
        alt: "Real estate website design by Optimax Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/industries/real-estate-2.jpg"],
  },
};

/* ── Structured data ─────────────────────────────────────────────────── */

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Real Estate Website Development",
  serviceType: "Website Development",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "India" },
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Real Estate Website Packages",
    itemListElement: PRICING_PACKAGES.map((pkg) => ({
      "@type": "Offer",
      name: `${pkg.name} Real Estate Website Package`,
      description: pkg.idealFor,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "INR",
        description: pkg.priceLabel,
      },
    })),
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: realEstateFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Real Estate Website Development" },
  ],
};

export default function RealEstateCampaignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />
      <CampaignPage />
    </>
  );
}

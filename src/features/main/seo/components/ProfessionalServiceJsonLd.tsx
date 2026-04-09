import Script from "next/script";
import { SITE_LOGO, SITE_URL } from "@/constants/site";
import { TESTIMONIALS } from "@/data/testimonials";
import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";

interface Address {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode?: string;
  addressCountry: string;
}

interface ProfessionalServiceJsonLdProps {
  name?: string;
  url?: string;
  description?: string;
  logo?: string;
  areaServed?: string | string[];
  type?:
    | "ProfessionalService"
    | "LocalBusiness"
    | "HomeAndConstructionBusiness"
    | "EventVenue"
    | Array<"ProfessionalService" | "LocalBusiness" | "HomeAndConstructionBusiness" | "EventVenue">;
  serviceTypes?: string[];
  priceRange?: string;
  telephone?: string;
  email?: string;
  sameAs?: string[];
  address?: Address;
}

const DEFAULT_ADDRESS: Address = {
  streetAddress: "Bandung",
  addressLocality: "Bandung",
  addressRegion: "Jawa Barat",
  addressCountry: "ID",
};

export default async function ProfessionalServiceJsonLd({
  name = "Fazdecore",
  url = SITE_URL,
  description =
    "Layanan dekorasi profesional untuk akad nikah, ulang tahun, khitanan, aqiqah, dan acara lainnya.",
  logo = SITE_LOGO,
  areaServed = "Bandung, Jawa Barat",
  type = ["ProfessionalService", "LocalBusiness"],
  serviceTypes = [
    "Dekorasi akad nikah",
    "Dekorasi ulang tahun",
    "Dekorasi khitanan",
    "Dekorasi aqiqah",
    "Dekorasi rumah dan kantor",
  ],
  priceRange = "Rp500.000 - Rp5.000.000",
  telephone = "081213480851",
  email = "info@fazdecore.com",
  sameAs,
  address = DEFAULT_ADDRESS,
}: ProfessionalServiceJsonLdProps) {
  const pengaturan = await PengaturanService.getDetailPengaturanAll().catch(() => null);
  const areaServedArray = Array.isArray(areaServed) ? areaServed : [areaServed];
  const organizationTypes = Array.isArray(type) ? type : [type];

  const normalizedPhone = pengaturan?.telepon?.replace(/\s+/g, "") || telephone;
  const normalizedEmail = pengaturan?.email || email;
  const normalizedAddressText = pengaturan?.alamat || address.streetAddress;
  const sameAsLinks =
    sameAs && sameAs.length > 0
      ? sameAs
      : [pengaturan?.facebook, pengaturan?.instagram].filter(Boolean) as string[];

  const json: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": organizationTypes,
    name,
    url,
    description,
    logo,
    image: logo,
    inLanguage: "id-ID",
    serviceType: serviceTypes,
    priceRange,
    areaServed: areaServedArray.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: normalizedAddressText,
      addressLocality: address.addressLocality,
      addressRegion: address.addressRegion,
      ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      addressCountry: address.addressCountry,
    },
    ...(normalizedPhone ? { telephone: normalizedPhone } : {}),
    ...(normalizedEmail ? { email: normalizedEmail } : {}),
    ...(sameAsLinks?.length ? { sameAs: sameAsLinks } : {}),
  };

  if (TESTIMONIALS.length > 0) {
    const reviewEntries = TESTIMONIALS.map((testimonial, index) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: testimonial.name,
      },
      datePublished: testimonial.date,
      name: "Ulasan Layanan FazDecore " + (index + 1),
      reviewBody: testimonial.comment,
      reviewRating: {
        "@type": "Rating",
        ratingValue: testimonial.rating,
        bestRating: 5,
        worstRating: 1,
      },
    }));

    const totalRating = TESTIMONIALS.reduce(
      (accumulator, testimonial) => accumulator + testimonial.rating,
      0
    );
    const ratingCount = TESTIMONIALS.length;
    const averageRating = Number((totalRating / ratingCount).toFixed(1));

    json.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: averageRating,
      reviewCount: ratingCount,
      ratingCount,
      bestRating: 5,
      worstRating: 1,
    };
    json.review = reviewEntries;
  }

  return (
    <Script
      id="jsonld-professionalservice"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

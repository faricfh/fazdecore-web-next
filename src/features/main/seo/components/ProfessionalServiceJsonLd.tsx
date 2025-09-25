import Script from "next/script";
import { SITE_LOGO, SITE_URL } from "@/constants/site";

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
    | "EventVenue";
  serviceTypes?: string[];
  priceRange?: string;
  telephone?: string;
  sameAs?: string[];
  address?: Address;
}

const DEFAULT_ADDRESS: Address = {
  streetAddress: "Bandung",
  addressLocality: "Bandung",
  addressRegion: "Jawa Barat",
  addressCountry: "ID",
};

export default function ProfessionalServiceJsonLd({
  name = "Fazdecore",
  url = SITE_URL,
  description =
    "Layanan dekorasi profesional untuk akad nikah, ulang tahun, khitanan, aqiqah, dan acara lainnya.",
  logo = SITE_LOGO,
  areaServed = "Bandung, Jawa Barat",
  type = "ProfessionalService",
  serviceTypes = [
    "Dekorasi akad nikah",
    "Dekorasi ulang tahun",
    "Dekorasi khitanan",
    "Dekorasi aqiqah",
    "Dekorasi rumah dan kantor",
  ],
  priceRange = "Rp500.000 - Rp10.000.000",
  telephone = "081213480851",
  sameAs,
  address = DEFAULT_ADDRESS,
}: ProfessionalServiceJsonLdProps) {
  const areaServedArray = Array.isArray(areaServed) ? areaServed : [areaServed];

  const json = {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url,
    description,
    logo,
    inLanguage: "id-ID",
    serviceType: serviceTypes,
    priceRange,
    areaServed: areaServedArray.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      addressRegion: address.addressRegion,
      ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      addressCountry: address.addressCountry,
    },
    ...(telephone ? { telephone } : {}),
    ...(sameAs?.length ? { sameAs } : {}),
  };

  return (
    <Script
      id="jsonld-professionalservice"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

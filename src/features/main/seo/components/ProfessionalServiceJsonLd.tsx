import Script from "next/script";
import { SITE_LOGO, SITE_URL } from "@/constants/site";

interface ProfessionalServiceJsonLdProps {
  name?: string;
  url?: string;
  description?: string;
  logo?: string;
  areaServed?: string;
  type?:
    | "ProfessionalService"
    | "LocalBusiness"
    | "HomeAndConstructionBusiness"
    | "EventVenue";
}

export default function ProfessionalServiceJsonLd({
  name = "Fazdecore",
  url = SITE_URL,
  description =
    "Layanan dekorasi profesional untuk akad nikah, ulang tahun, khitanan, aqiqah, dan acara lainnya.",
  logo = SITE_LOGO,
  areaServed = "ID",
  type = "ProfessionalService",
}: ProfessionalServiceJsonLdProps) {
  const json = {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url,
    description,
    logo,
    areaServed,
    inLanguage: "id-ID",
    sameAs: [] as string[],
  };

  return (
    <Script id="jsonld-professionalservice" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
  );
}

import Script from "next/script";
import { ABSOLUTE_URL } from "@/constants/site";

const SERVICES = [
  {
    name: "Dekorasi Akad dan Resepsi Bandung",
    description:
      "Paket dekorasi akad dan resepsi Bandung dengan konsep elegan dan budget-friendly untuk pasangan muslim.",
    path: "/dekorasi#akad-nikah",
    serviceType: "Dekorasi Akad Nikah Bandung",
  },
  {
    name: "Dekorasi Ulang Tahun Bandung",
    description:
      "Dekorasi ulang tahun Bandung untuk anak dan dewasa dengan tema personal dan properti lengkap.",
    path: "/dekorasi#ulang-tahun",
    serviceType: "Dekorasi Ulang Tahun Bandung",
  },
  {
    name: "Dekorasi Khitanan dan Aqiqah Bandung",
    description:
      "Dekorasi khitanan dan aqiqah Bandung yang hangat dan modern untuk keluarga.",
    path: "/dekorasi#khitanan",
    serviceType: "Dekorasi Khitanan Bandung",
  },
  {
    name: "Dekorasi Corporate & Launching Bandung",
    description:
      "Dekorasi corporate Bandung untuk launching brand, gathering perusahaan, dan event promosi.",
    path: "/dekorasi#corporate",
    serviceType: "Dekorasi Corporate Bandung",
  },
];

export default function ServiceCatalogJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        serviceType: service.serviceType,
        provider: {
          "@type": ["ProfessionalService", "LocalBusiness"],
          name: "Fazdecore",
        },
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: "Bandung",
          },
          {
            "@type": "AdministrativeArea",
            name: "Bandung Raya",
          },
        ],
        url: ABSOLUTE_URL(service.path),
      },
    })),
  };

  return (
    <Script
      id="jsonld-service-catalog"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

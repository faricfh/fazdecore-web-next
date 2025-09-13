import Script from "next/script";

export interface ProductOffer {
  price: number;
  priceCurrency?: string; // default IDR
  availability?:
    | "InStock"
    | "OutOfStock"
    | "PreOrder"
    | "LimitedAvailability";
}

interface ProductJsonLdProps {
  name: string;
  url: string;
  description?: string;
  images?: string[];
  sku?: string | number | null;
  brand?: string;
  category?: string | null;
  offer?: ProductOffer | null;
}

export default function ProductJsonLd({
  name,
  url,
  description,
  images = [],
  sku,
  brand = "Fazdecore",
  category,
  offer,
}: ProductJsonLdProps) {
  const json: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    url,
    description,
    image: images,
    brand: brand ? { "@type": "Brand", name: brand } : undefined,
    sku: sku ?? undefined,
    category: category ?? undefined,
  };

  if (offer && typeof offer.price === "number") {
    json.offers = {
      "@type": "Offer",
      price: offer.price,
      priceCurrency: offer.priceCurrency ?? "IDR",
      availability: offer.availability
        ? `https://schema.org/${offer.availability}`
        : undefined,
      url,
    };
  }

  return (
    <Script
      id="jsonld-product"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

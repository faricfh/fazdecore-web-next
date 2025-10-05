import Script from "next/script";
import { TESTIMONIALS } from "@/data/testimonials";

export interface ProductOffer {
  price: number;
  priceCurrency?: string;
  availability?:
    | "InStock"
    | "OutOfStock"
    | "PreOrder"
    | "LimitedAvailability";
  priceValidUntil?: string;
  hasMerchantReturnPolicy?: Record<string, unknown>;
  shippingDetails?: Record<string, unknown> | Record<string, unknown>[];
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
  const baseJson: Record<string, unknown> = {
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

  const reviewEntries = TESTIMONIALS.map((testimonial, index) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: testimonial.name,
    },
    datePublished: testimonial.date,
    name: "Ulasan FazDecore " + (index + 1),
    reviewBody: testimonial.comment,
    reviewRating: {
      "@type": "Rating",
      ratingValue: testimonial.rating,
      bestRating: 5,
      worstRating: 1,
    },
  }));

  if (reviewEntries.length > 0) {
    const totalRating = TESTIMONIALS.reduce(
      (accumulator, testimonial) => accumulator + testimonial.rating,
      0
    );
    const ratingCount = TESTIMONIALS.length;
    const averageRating = Number((totalRating / ratingCount).toFixed(1));
    baseJson.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: averageRating,
      reviewCount: ratingCount,
      ratingCount,
      bestRating: 5,
      worstRating: 1,
    };
    baseJson.review = reviewEntries;
  }

  if (offer && typeof offer.price === "number") {
    const priceCurrency = offer.priceCurrency ?? "IDR";
    const defaultExpiry = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];

    const defaultReturnPolicy: Record<string, unknown> = {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "ID",
      returnPolicyCategory: "https://schema.org/ReturnNotPermitted",
    };

    const defaultShippingDetails: Record<string, unknown> = {
      "@type": "OfferShippingDetails",
      doesShip: true,
      shippingOrigin: {
        "@type": "PostalAddress",
        addressLocality: "Bandung",
        addressRegion: "Jawa Barat",
        addressCountry: "ID",
      },
      shippingDestination: {
        "@type": "DefinedRegion",
        addressCountry: "ID",
      },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 1,
          maxValue: 2,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 1,
          maxValue: 3,
          unitCode: "DAY",
        },
      },
      shippingRate: {
        "@type": "MonetaryAmount",
        value: 0,
        currency: priceCurrency,
      },
    };

    const offerJson: Record<string, unknown> = {
      "@type": "Offer",
      price: offer.price,
      priceCurrency,
      availability: offer.availability
        ? "https://schema.org/" + offer.availability
        : undefined,
      url,
      priceValidUntil: offer.priceValidUntil ?? defaultExpiry,
      hasMerchantReturnPolicy:
        offer.hasMerchantReturnPolicy ?? defaultReturnPolicy,
      shippingDetails: offer.shippingDetails ?? defaultShippingDetails,
    };

    baseJson.offers = offerJson;
  }

  return (
    <Script
      id="jsonld-product"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(baseJson) }}
    />
  );
}

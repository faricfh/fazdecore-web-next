import Script from "next/script";
import { SITE_URL } from "@/constants/site";

interface WebSiteJsonLdProps {
  name?: string;
  url?: string;
  includeSearchAction?: boolean;
  searchPathTemplate?: string; // e.g., "/?q={search_term_string}"
}

export default function WebSiteJsonLd({
  name = "Fazdecore",
  url = SITE_URL,
  includeSearchAction = false,
  searchPathTemplate = "/?q={search_term_string}",
}: WebSiteJsonLdProps) {
  const target = url.replace(/\/$/, "") + (searchPathTemplate.startsWith("/") ? "" : "/") + searchPathTemplate;

  const json: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
  };

  if (includeSearchAction) {
    json.potentialAction = {
      "@type": "SearchAction",
      target,
      "query-input": "required name=search_term_string",
    };
  }

  return (
    <Script id="jsonld-website" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
  );
}

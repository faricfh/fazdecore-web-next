import Script from "next/script";

interface WebSiteJsonLdProps {
  name?: string;
  url?: string;
  searchPathTemplate?: string; // e.g., "/?q={search_term_string}"
}

export default function WebSiteJsonLd({
  name = "Fazdecore",
  url = "https://fazdecore.com",
  searchPathTemplate = "/?q={search_term_string}",
}: WebSiteJsonLdProps) {
  const target = url.replace(/\/$/, "") + (searchPathTemplate.startsWith("/") ? "" : "/") + searchPathTemplate;

  const json = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    potentialAction: {
      "@type": "SearchAction",
      target,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <Script id="jsonld-website" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
  );
}


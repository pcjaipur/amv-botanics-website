import { useEffect } from "react";

const SITE_URL = "https://amvbotanics.com";
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(url) {
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", url);
}

export default function SEOHead({ title, description, path = "/" }) {
  useEffect(() => {
    const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
    const pageUrl = `${SITE_URL}${normalizedPath}`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", "index, follow, max-image-preview:large");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", pageUrl);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", "AMV Botanics");
    upsertMeta("name", "twitter:card", "summary");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertCanonical(pageUrl);

    const segments = normalizedPath.split("/").filter(Boolean);
    const breadcrumbItems = [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL + "/",
      },
    ];

    if (segments.length) {
      breadcrumbItems.push({
        "@type": "ListItem",
        position: 2,
        name: title.split("|")[0].trim(),
        item: pageUrl,
      });
    }

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems,
    };

    let schemaScript = document.getElementById("page-breadcrumb-schema");
    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.type = "application/ld+json";
      schemaScript.id = "page-breadcrumb-schema";
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(breadcrumbSchema);

    return () => {
      // The next route updates the same metadata and breadcrumb schema elements.
    };
  }, [title, description, path]);

  return null;
}

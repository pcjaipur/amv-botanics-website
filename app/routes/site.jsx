import { useEffect } from "react";
import { useLoaderData, useLocation } from "react-router";

import App from "../../src/App.jsx";
import Navbar from "../../src/components/Navbar.jsx";
import Footer from "../../src/components/Footer.jsx";
import About from "../../src/components/About.jsx";
import Quality from "../../src/components/Quality.jsx";
import Contact from "../../src/components/Contact.jsx";
import SEOPage from "../../src/pages/SEOPage.jsx";
import { pages } from "../../src/pages/pageContent.js";

const SITE_URL = "https://amvbotanics.com";

const routeMetadata = {
  "/": {
    title: "AMV Botanics | Ayurvedic & Herbal Products Manufacturer in India",
    description:
      "AMV Botanics Private Limited is an Ayurvedic and herbal products manufacturer based in Jaipur, India. Explore herbal juices, syrups, personal care products and manufacturing enquiries.",
  },

  "/about-us/": {
    title: "About AMV Botanics | Ayurvedic Manufacturer Established in Jaipur",
    description:
      "Know AMV Botanics Private Limited, an Ayurvedic and herbal products company established in Jaipur, Rajasthan, with a manufacturing journey since 2008.",
  },

  "/quality/": {
    title: "Quality & Manufacturing Practices | AMV Botanics",
    description:
      "Learn about AMV Botanics' quality approach, manufacturing practices and quality-related business information.",
  },

  "/contact/": {
    title: "Contact AMV Botanics | Ayurvedic Product Business Enquiries",
    description:
      "Contact AMV Botanics Private Limited in Sitapura, Jaipur for Ayurvedic and herbal product, bulk supply, private label and export enquiries.",
  },

  "/404/": {
    title: "Page Not Found | AMV Botanics",
    description: "The requested AMV Botanics page could not be found.",
  },
};

// Add SEO metadata for content pages.
for (const page of Object.values(pages)) {
  routeMetadata[page.path] = {
    title: page.title,
    description: page.description,
  };
}

// Normalize URL paths.
function normalizePath(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }

  const trimmedPath = pathname.replace(/^\/+|\/+$/g, "");
  const clean = "/" + trimmedPath + "/";

  if (clean === "/facilities/") {
    return "/manufacturing-facilities/";
  }

  return clean;
}
// Generate page data.
function getPageData(pathname) {
  const path = normalizePath(pathname);
  const metadata = routeMetadata[path] || routeMetadata["/404/"];

  const pageName =
    path === "/"
      ? "Home"
      : metadata.title.split("|")[0].trim();

  return {
    path,
    title: metadata.title,
    description: metadata.description,
    pageName,
    pageUrl: `${SITE_URL}${path}`,
    isNotFound: !routeMetadata[path],
  };
}

// Server loader.
export async function loader({ request }) {
  const url = new URL(request.url);

  return getPageData(url.pathname);
}

// SEO metadata including canonical URL.
export function meta({ data }) {
  const page = data || routeMetadata["/404/"];

  const pageUrl =
    page.pageUrl || `${SITE_URL}/404/`;

  return [
    { title: page.title },

    {
      name: "description",
      content: page.description,
    },

    {
      name: "robots",
      content: page.isNotFound
        ? "noindex, follow"
        : "index, follow, max-image-preview:large",
    },

    {
      tagName: "link",
      rel: "canonical",
      href: pageUrl,
    },

    {
      property: "og:type",
      content: "website",
    },

    {
      property: "og:site_name",
      content: "AMV Botanics",
    },

    {
      property: "og:title",
      content: page.title,
    },

    {
      property: "og:description",
      content: page.description,
    },

    {
      property: "og:url",
      content: pageUrl,
    },

    {
      name: "twitter:card",
      content: "summary",
    },

    {
      name: "twitter:title",
      content: page.title,
    },

    {
      name: "twitter:description",
      content: page.description,
    },
  ];
}

// Shared page layout.
function StandardPage({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

// SEO content pages.
function ContentPage({ page }) {
  return (
    <StandardPage>
      <SEOPage
        eyebrow={page.eyebrow}
        title={page.heading}
        intro={page.intro}
        sections={page.sections}
      />
    </StandardPage>
  );
}

// About page.
function AboutPage() {
  return (
    <StandardPage>
      <About headingLevel="h1" />
    </StandardPage>
  );
}

// Quality page.
function QualityPage() {
  return (
    <StandardPage>
      <Quality headingLevel="h1" />
    </StandardPage>
  );
}

// Contact page.
function ContactPage() {
  return (
    <StandardPage>
      <Contact headingLevel="h1" />
    </StandardPage>
  );
}

// Not found page.
function NotFound() {
  return (
    <StandardPage>
      <main className="min-h-[60vh] bg-[#F8F5EC] px-6 py-24 text-center text-[#173D2B]">
        <h1 className="font-serif text-5xl">
          Page not found
        </h1>

        <p className="mt-5">
          The page you are looking for may have moved.
        </p>

        <a
          href="/"
          className="mt-8 inline-block rounded-full bg-[#173D2B] px-7 py-3 text-white"
        >
          Back to Home
        </a>
      </main>
    </StandardPage>
  );
}

// Breadcrumb structured data.
function BreadcrumbSchema({ page }) {
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
  ];

  if (page.path !== "/") {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: page.pageName,
      item: page.pageUrl,
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}

// Main route component.
export default function SiteRoute() {
  const page = useLoaderData();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  let content;

  switch (page.path) {
    case "/":
      content = <App />;
      break;

    case "/about-us/":
      content = <AboutPage />;
      break;

    case "/products/":
      content = <ContentPage page={pages.products} />;
      break;

    case "/herbal-juices/":
      content = <ContentPage page={pages.juices} />;
      break;

    case "/herbal-syrups/":
      content = <ContentPage page={pages.syrups} />;
      break;

    case "/personal-care-products/":
      content = <ContentPage page={pages.personalCare} />;
      break;

    case "/private-label-manufacturing/":
      content = <ContentPage page={pages.privateLabel} />;
      break;

    case "/manufacturing-facilities/":
      content = <ContentPage page={pages.facilities} />;
      break;

    case "/export/":
      content = <ContentPage page={pages.export} />;
      break;

    case "/quality/":
      content = <QualityPage />;
      break;

    case "/contact/":
      content = <ContactPage />;
      break;

    default:
      content = <NotFound />;
  }

  return (
    <>
      <BreadcrumbSchema page={page} />
      {content}
    </>
  );
}

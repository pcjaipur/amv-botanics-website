import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import "../src/index.css";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://amvbotanics.com/#organization",
  name: "AMV Botanics Private Limited",
  alternateName: "A.M.V Botanics",
  url: "https://amvbotanics.com/",
  foundingDate: "2007",
  description:
    "Ayurvedic and herbal products manufacturer based in Jaipur, Rajasthan, India.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "J-384, RIICO Industrial Area, Sitapura",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302022",
    addressCountry: "IN",
  },
  telephone: "+91-96643-33826",
  founder: {
    "@type": "Person",
    name: "Vinod Kumar Deshwal",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-96643-33826",
    contactType: "business enquiries",
    areaServed: ["IN", "AS", "AU"],
  },
};

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#173D2B" />
        <Meta />
        <Links />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}

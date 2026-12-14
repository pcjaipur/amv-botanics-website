import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import App from "./App";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./components/About";
import Quality from "./components/Quality";
import Contact from "./components/Contact";
import SEOHead from "./seo/SEOHead";
import SEOPage from "./pages/SEOPage";
import { pages } from "./pages/pageContent";

function StandardPage({ title, description, path, children }) {
  return (
    <>
      <SEOHead title={title} description={description} path={path} />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

function ContentPage({ page }) {
  return (
    <StandardPage title={page.title} description={page.description} path={page.path}>
      <SEOPage eyebrow={page.eyebrow} title={page.heading} intro={page.intro} sections={page.sections} />
    </StandardPage>
  );
}

function AboutPage() {
  return (
    <StandardPage
      title="About AMV Botanics | Ayurvedic Manufacturer Established in Jaipur"
      description="Know AMV Botanics Private Limited, an Ayurvedic and herbal products company established in Jaipur, Rajasthan, with a manufacturing journey since 2008."
      path="/about-us/"
    >
      <About />
    </StandardPage>
  );
}

function QualityPage() {
  return (
    <StandardPage
      title="Quality & Manufacturing Practices | AMV Botanics"
      description="Learn about AMV Botanics' quality approach, manufacturing practices and quality-related business information."
      path="/quality/"
    >
      <Quality />
    </StandardPage>
  );
}

function ContactPage() {
  return (
    <StandardPage
      title="Contact AMV Botanics | Ayurvedic Product Business Enquiries"
      description="Contact AMV Botanics Private Limited in Sitapura, Jaipur for Ayurvedic and herbal product, bulk supply, private label and export enquiries."
      path="/contact/"
    >
      <Contact />
    </StandardPage>
  );
}

function NotFound() {
  return (
    <StandardPage title="Page Not Found | AMV Botanics" description="The requested AMV Botanics page could not be found." path="/404/">
      <main className="min-h-[60vh] bg-[#F8F5EC] px-6 py-24 text-center text-[#173D2B]">
        <h1 className="font-serif text-5xl">Page not found</h1>
        <p className="mt-5">The page you are looking for may have moved.</p>
        <a href="/" className="mt-8 inline-block rounded-full bg-[#173D2B] px-7 py-3 text-white">Back to Home</a>
      </main>
    </StandardPage>
  );
}

function RouteContent() {
  // Return visitors to the top when changing between pages.
  const location = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  return (
    <Routes>
      <Route path="/" element={<><SEOHead title="AMV Botanics | Ayurvedic & Herbal Products Manufacturer in India" description="AMV Botanics Private Limited is an Ayurvedic and herbal products manufacturer based in Jaipur, India. Explore herbal juices, syrups, personal care products and manufacturing enquiries." path="/" /><App /></>} />
      <Route path="/about-us/" element={<AboutPage />} />
      <Route path="/products/" element={<ContentPage page={pages.products} />} />
      <Route path="/herbal-juices/" element={<ContentPage page={pages.juices} />} />
      <Route path="/herbal-syrups/" element={<ContentPage page={pages.syrups} />} />
      <Route path="/personal-care-products/" element={<ContentPage page={pages.personalCare} />} />
      <Route path="/private-label-manufacturing/" element={<ContentPage page={pages.privateLabel} />} />
      <Route path="/manufacturing-facilities/" element={<ContentPage page={pages.facilities} />} />
      <Route path="/export/" element={<ContentPage page={pages.export} />} />
      <Route path="/quality/" element={<QualityPage />} />
      <Route path="/contact/" element={<ContactPage />} />
      <Route path="/facilities/" element={<Navigate to="/manufacturing-facilities/" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function AppRoutes() {
  return <BrowserRouter><RouteContent /></BrowserRouter>;
}

import { motion } from "motion/react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ProductMarquee from "./components/ProductMarquee";
import Footer from "./components/Footer";
import Quality from "./components/Quality";
import Contact from "./components/Contact";
import Expertise from "./components/Expertise";

import privateLabelImage from "./assets/private-label-products-reference.png";

function App() {
  const businessServices = [
    "Ayurvedic Products",
    "Custom Branding",
    "Bulk Manufacturing",
    "Pan India Supply",
    "White Label Ayurvedic Products",
    "Private Label Manufacturing",
    "Contractual Manufacturing",
  ];

  const manufacturingBenefits = [
    "Private Label & Contract Manufacturing",
    "Custom Packaging & Product Solutions",
    "Reliable Bulk Production & Timely Delivery",
  ];

  const whatsappLink =
    "https://wa.me/919664333826?text=Hello%20AMV%20Botanics%2C%20I%20would%20like%20to%20make%20a%20business%20enquiry.";

  return (
    <div className="min-h-screen overflow-hidden bg-[#F8F5EC] text-[#173D2B]">

      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <Hero />

      {/* ================= PRIVATE LABEL SECTION ================= */}
      <section
        id="private-label"
        className="scroll-mt-24 overflow-hidden bg-[#FFF7E9] px-6 py-16 md:px-16 md:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#A66A36]">
              Private Label & Contract Manufacturing
            </p>

            <h2 className="font-serif text-4xl font-semibold leading-tight text-[#713817] md:text-6xl">
              Start Your Own Ayurvedic Brand
              <br />

              <span className="italic text-[#D35400]">
                With AMV Botanics!
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-gray-700 md:text-lg">
              Launch your Ayurvedic or herbal brand with
              reliable private labeling, custom packaging,
              product formulation, and bulk manufacturing
              support.
            </p>

            {/* Manufacturing Benefits */}
            <div className="mt-7 space-y-5">
              {manufacturingBenefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D35400] text-xs font-bold text-white">
                    ✓
                  </span>

                  <p className="text-sm font-medium text-gray-800 md:text-base">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            {/* Get a Quote Button */}
            <a
              href="#contact"
              className="mt-8 inline-flex rounded-xl bg-[#713817] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#9A4D20]"
            >
              GET A QUOTE
            </a>

            {/* WhatsApp Enquiry Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 mt-3 inline-flex rounded-xl border border-[#713817] px-6 py-4 text-sm font-semibold text-[#713817] transition duration-300 hover:bg-[#713817] hover:text-white"
            >
              WhatsApp Enquiry
            </a>
          </motion.div>

          {/* Right Product Image */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src={privateLabelImage}
              alt="Private label Ayurvedic product packaging"
              className="mx-auto w-full max-w-3xl object-contain"
            />
          </motion.div>

        </div>
      </section>

      {/* ================= BUSINESS MOTION STRIP ================= */}
      <section
        aria-label="Our manufacturing services"
        className="overflow-hidden bg-[#173D2B] py-5"
      >
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 35,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center"
            >
              {businessServices.map((service) => (
                <div
                  key={`${group}-${service}`}
                  className="flex shrink-0 items-center"
                >
                  <span className="whitespace-nowrap px-7 text-sm font-semibold uppercase tracking-wider text-[#F8E8C7] md:px-10 md:text-base">
                    {service}
                  </span>

                  <span className="text-xl text-[#D4B77B]">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section id="about" className="scroll-mt-28 relative"></section> 
      
      <About />

      {/* =================Our Expertise Section===========*/}

      <Expertise />

      {/* ================= PRODUCT NAMES MARQUEE ================= */}
      <ProductMarquee />

      {/* ================= QUALITY & CERTIFICATIONS ================= */}
      <Quality />

      {/* ================= CONTACT FORM ================= */}
      <Contact />

      {/* ================= FOOTER ================= */}
      <Footer />

      {/* ================= FLOATING WHATSAPP BUTTON ================= */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AMV Botanics on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition duration-300 hover:scale-110 hover:bg-[#1EBE5D]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.49 0 .14 5.35.14 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.27-1.65a11.9 11.9 0 0 0 5.8 1.5h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.44ZM12.08 21.8a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-3.72.98.99-3.63-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.46 4.45-9.91 9.92-9.91a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.92 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.45.3-1.14 1.4-1.71 1.67-.2.28-.1.5-.15.68-.15.2 0 .4.07.58.27.18.2.67.78.67 1.87 0 1.1-.7 2.16-.8 2.31-.1.15-.16.32-.3.43-.15.1-.3.22-.45.28-.15.05-.35.1-.55.07-.2-.03-.42-.07-.65-.15-.23-.08-.5-.18-.77-.3-1.1-.48-2.01-1.17-2.75-2.08-.74-.9-1.22-1.96-1.36-2.16-.14-.2-.01-.3.1-.4.1-.1.2-.25.3-.38.1-.13.13-.23.2-.38.07-.15.03-.28-.02-.4-.05-.13-.68-1.64-.93-2.24-.25-.6-.5-.5-.68-.5h-.58c-.2 0-.5.07-.77.37-.27.3-1.03 1.01-1.03 2.46 0 1.45 1.05 2.85 1.2 3.05.15.2 2.07 3.15 5.01 4.42.7.3 1.25.48 1.67.61.7.22 1.34.19 1.85.12.56-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </a>

    </div>
  );
}

export default App;
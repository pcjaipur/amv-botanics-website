
import { motion } from "motion/react";
import productImage from "../assets/private-label-products-reference.png";

const benefits = [
  "Private Label & Contract Manufacturing",
  "Custom Packaging & Product Solutions",
  "Reliable Bulk Production & Timely Delivery",
];

export default function PrivateLabelSection() {
  return (
    <section
      id="private-label"
      className="overflow-hidden bg-[#FFF7E9] px-6 py-16 md:px-16 md:py-20"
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
            product formulation, and bulk manufacturing support.
          </p>

          {/* Benefits */}
          <div className="mt-7 space-y-5">
            {benefits.map((benefit) => (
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

          {/* Quote Button */}
          <a
            href="#contact"
            className="mt-8 inline-flex rounded-xl bg-[#713817] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#9A4D20]"
          >
            GET A QUOTE
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919664333826?text=Hello%20AMV%20Botanics%2C%20I%20am%20interested%20in%20private%20label%20and%20contract%20manufacturing."
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 mt-3 inline-flex rounded-xl border border-[#713817] px-6 py-4 text-sm font-semibold text-[#713817] transition hover:bg-[#713817] hover:text-white"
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
            src={productImage}
            alt="Private label Ayurvedic product packaging and branding"
            className="mx-auto w-full max-w-3xl object-contain"
          />
        </motion.div>

      </div>
    </section>
  );
}

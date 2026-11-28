
import { motion } from "motion/react";

const services = [
  "Ayurvedic Products",
  "Custom Branding",
  "Bulk Manufacturing",
  "Pan India Supply",
  "White Label Ayurvedic Products",
  "Private Label Manufacturing",
  "Contractual Manufacturing",
];

export default function BusinessMotionStrip() {
  return (
    <section className="overflow-hidden bg-[#173D2B] py-5">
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
            {services.map((service) => (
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
  );
}

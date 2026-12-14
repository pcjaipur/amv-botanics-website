import { motion } from "motion/react";

const certifications = [
  {
    name: "GMP",
    title: "Good Manufacturing Practice",
    style: "border-green-700 text-green-800",
  },
  {
    name: "HALAL",
    title: "Halal Certified",
    style: "border-emerald-700 text-emerald-800",
  },
  {
    name: "KOSHER",
    title: "Kosher Certified",
    style: "border-slate-800 text-slate-900",
  },
  {
    name: "ISO 22000:2018",
    title: "Food Safety Management",
    style: "border-blue-700 text-blue-800",
  },
  {
    name: "USFDA",
    title: "US FDA Registration",
    style: "border-red-700 text-red-800",
  },
  {
    name: "D-U-N-S",
    title: "Business Identification",
    style: "border-amber-700 text-amber-800",
  },
];

export default function Quality({ headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <section
      id="quality"
      className="scroll-mt-24 bg-white px-6 py-20 md:px-16"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
            Our Commitment
          </p>

          <Heading className="mt-4 font-serif text-4xl font-bold text-green-950 md:text-5xl">
            Quality & Certifications
          </Heading>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-600">
            At AMV Botanics Pvt. Ltd., quality is inspired by
            the timeless principles of Ayurveda. Our approach
            focuses on responsible manufacturing, attention
            to formulation, and respect for traditional
            Ayurvedic knowledge.
          </p>
        </motion.div>

        {/* Certification Logo Area */}
        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">

          {certifications.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="flex min-h-[150px] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-[#FCFAF5] p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-full border-2 ${item.style}`}
              >
                <span className="text-center text-sm font-extrabold">
                  {item.name}
                </span>
              </div>

              <p className="mt-4 text-xs font-medium text-gray-600">
                {item.title}
              </p>
            </motion.div>
          ))}

        </div>

        {/* Ayurveda Quality Philosophy */}
        <div className="mt-14 rounded-3xl bg-[#173D2B] px-7 py-10 text-center text-white md:px-16">

          <h3 className="font-serif text-3xl italic md:text-4xl">
            Quality According to Ayurveda
          </h3>

          <p className="mx-auto mt-6 max-w-4xl leading-8 text-green-100/85">
            Ayurveda teaches us to value purity, balance,
            thoughtful preparation and harmony with nature.
            At AMV Botanics Pvt. Ltd., we draw inspiration
            from these traditional principles while pursuing
            consistent manufacturing practices and
            responsible product development. Our commitment
            is to preserve the spirit of Ayurvedic wisdom
            and deliver products with care, integrity
            and attention to quality.
          </p>

        </div>

      </div>
    </section>
  );
}
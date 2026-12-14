import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function SEOPage({ eyebrow, title, intro, sections = [], cta = true }) {
  return (
    <main className="min-h-[70vh] bg-[#F8F5EC] text-[#173D2B]">
      <section className="px-6 pb-16 pt-16 md:px-16 md:pb-24 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#9A7438]">{eyebrow}</p>
            <h1 className="font-serif text-4xl leading-tight md:text-6xl">{title}</h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-[#647267] md:text-lg">{intro}</p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {sections.map((section, index) => (
              <motion.section
                key={section.heading}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="rounded-3xl border border-[#173D2B]/10 bg-white/70 p-7 md:p-9"
              >
                <h2 className="font-serif text-2xl md:text-3xl">{section.heading}</h2>
                <p className="mt-4 leading-7 text-[#647267]">{section.body}</p>
                {section.items?.length > 0 && (
                  <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-[#526257]">
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </motion.section>
            ))}
          </div>

          {cta && (
            <div className="mt-14 rounded-[32px] bg-[#173D2B] px-7 py-10 text-center text-[#F8F5EC] md:px-12">
              <h2 className="font-serif text-3xl md:text-4xl">Discuss your product requirements with AMV Botanics</h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">Contact our team for product, bulk supply, customized manufacturing and business enquiries.</p>
              <Link to="/contact/" className="mt-7 inline-flex rounded-full bg-[#D4B77B] px-7 py-3 font-semibold text-[#173D2B] transition hover:bg-white">Make a Business Enquiry</Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

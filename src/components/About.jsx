

import { motion } from "motion/react";

const companyValues = [
  {
    title: "Traditional Wisdom",
    description:
      "Inspired by the timeless principles and traditional knowledge of Ayurveda.",
    symbol: "🌿",
  },
  {
    title: "Manufacturing Experience",
    description:
      "Continuing our Ayurvedic manufacturing journey since 2008.",
    symbol: "🏭",
  },
  {
    title: "Diverse Product Portfolio",
    description:
      "A growing portfolio of more than 150 Ayurvedic products.",
    symbol: "🍃",
  },
];

export default function About({ headingLevel = "h2" }) {
  const Heading = headingLevel;

  return (
    <div id="about" className="min-h-screen scroll-mt-24 bg-[#F8F5EC] text-[#173D2B]">

      {/* About Hero */}
      <section className="px-6 py-24 md:px-16">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7438]">
              About AMV Botanics
            </p>

            <Heading className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
              A Journey Rooted
              <br />

              <span className="italic text-[#9A7438]">
                in Ayurveda.
              </span>
            </Heading>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#647267]">
              AMV Botanics Pvt. Ltd. is an Ayurvedic products
              manufacturing company dedicated to the
              traditional principles of Ayurveda and
              the knowledge preserved through generations.
            </p>
          </motion.div>

          {/* Company Introduction */}
          <div className="mt-20 grid gap-12 lg:grid-cols-2">

            <div className="rounded-[35px] bg-[#E5E8D8] p-10 md:p-14">
              <p className="text-sm uppercase tracking-widest text-[#9A7438]">
                Our Story
              </p>

              <h3 className="mt-6 font-serif text-4xl">
                Manufacturing Since 2008
              </h3>

              <p className="mt-6 leading-8 text-[#647267]">
                Our manufacturing journey began in 2008
                with a commitment to Ayurvedic product
                manufacturing inspired by traditional
                knowledge and principles.
              </p>

              <p className="mt-5 leading-8 text-[#647267]">
                Over the years, we have continued to
                expand our product portfolio and develop
                a diverse range of Ayurvedic products
                for different wellness and personal
                care requirements.
              </p>
            </div>

            <div className="flex flex-col justify-center">

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7438]">
                Who We Are
              </p>

              <h3 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">
                Tradition Meets
                <br />

                <span className="italic text-[#9A7438]">
                  Experience.
                </span>
              </h3>

              <p className="mt-7 leading-8 text-[#647267]">
                At AMV Botanics, we believe that Ayurveda
                represents a valuable heritage of
                traditional knowledge and holistic
                understanding of well-being.
              </p>

              <p className="mt-5 leading-8 text-[#647267]">
                Our approach is inspired by these
                principles while remaining attentive
                to the evolving needs of the modern
                Ayurvedic product market.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* Company Highlights */}
      <section className="bg-[#173D2B] px-6 py-20 text-white md:px-16">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4B77B]">
              Our Foundation
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              What Defines Us
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {companyValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <span className="text-4xl">
                  {value.symbol}
                </span>

                <h3 className="mt-7 font-serif text-2xl">
                  {value.title}
                </h3>

                <p className="mt-4 leading-7 text-green-100/70">
                  {value.description}
                </p>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* Vision and Mission */}
      <section className="px-6 py-24 md:px-16">

        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

          <div className="rounded-3xl bg-white p-9 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7438]">
              Our Vision
            </p>

            <h2 className="mt-6 font-serif text-3xl">
              A Future Inspired by Ayurveda
            </h2>

            <p className="mt-6 leading-8 text-[#647267]">
              To build a trusted Ayurvedic manufacturing
              company that honours traditional wisdom
              and contributes to the evolving world
              of herbal and wellness products.
            </p>
          </div>

          <div className="rounded-3xl bg-[#E5E8D8] p-9 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7438]">
              Our Mission
            </p>

            <h2 className="mt-6 font-serif text-3xl">
              Dedicated to Wellness
            </h2>

            <p className="mt-6 leading-8 text-[#647267]">
              To continue developing and manufacturing
              Ayurvedic products inspired by traditional
              principles, with a focus on product
              diversity and long-term business relationships.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

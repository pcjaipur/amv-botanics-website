
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        id="home"
        className="relative px-6 pb-20 pt-16 md:px-16 md:pb-28 md:pt-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          {/* Hero Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7438]">
              Established in Jaipur in 2007 · Ayurvedic Manufacturing Since 2008
            </p>

            <h1 className="text-5xl font-medium leading-[1.15] tracking-tight md:text-7xl">
              Ayurvedic & Herbal Products Manufacturer
              <span className="mt-2 block font-serif italic text-[#9A7438]">
                Rooted in Ayurveda. Dedicated to Wellness.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#647267]">
              Ancient Ayurvedic Wisdom. Generations of Knowledge.
              A Commitment to Healthy Living.
            </p>

            <p className="mt-5 max-w-xl leading-7 text-[#647267]">
              Inspired by the timeless wisdom of Ayurveda and
              its traditional principles of formulation,
              AMV Botanics Private Limited, established in Jaipur in 2007, has pursued Ayurvedic product manufacturing since 2008.
            </p>

            <p className="mt-4 max-w-xl leading-7 text-[#647267]">
              With a deep respect for Ayurvedic heritage and
              a commitment to our manufacturing journey,
              we continue to develop a diverse range of
              Ayurvedic products rooted in traditional knowledge.
            </p>

            {/* Hero Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#products"
                className="rounded-full bg-[#173D2B] px-8 py-4 text-sm font-medium text-white transition duration-300 hover:bg-[#28573D]"
              >
                Explore Our Products
              </a>

              <a
                href="#journey"
                className="rounded-full border border-[#173D2B]/30 px-8 py-4 text-sm font-medium text-[#173D2B] transition duration-300 hover:bg-[#173D2B] hover:text-white"
              >
                Discover Our Journey
              </a>

            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative isolate flex min-h-[450px] items-center justify-center overflow-hidden rounded-[40px] bg-[#E5E8D8] md:min-h-[550px]">

              {/* Decorative Background */}
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D1D9C1] blur-3xl" />

              <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#C7D3B7] blur-3xl" />

              {/* Ayurvedic Herbal Manufacturing Video */}
              <video
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                aria-label="Herbal ingredients and traditional Ayurvedic manufacturing"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source
                  src="/videos/about-herbal-process.mp4"
                  type="video/mp4"
                />

                Your browser does not support HTML video.
              </video>

              {/* Video Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/75 via-transparent to-[#173D2B]/10" />

              <div className="absolute bottom-8 left-6 right-6 z-10 text-center md:bottom-10">
                <p className="font-serif text-3xl italic text-white drop-shadow-md md:text-4xl">
                  Ancient Wisdom
                </p>

                <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/90">
                  Naturally Inspired
                </p>
              </div>

              {/* Floating Label */}
              <div className="absolute left-5 top-5 z-20 rounded-2xl border border-white/50 bg-white/85 px-5 py-4 shadow-lg backdrop-blur-md md:left-8 md:top-8">
                <p className="text-xs uppercase tracking-widest text-[#8B754B]">
                  Our Heritage
                </p>

                <p className="mt-1 font-serif text-lg text-[#173D2B] md:text-xl">
                  Manufacturing since 2008
                </p>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Company Statistics */}
        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-5 border-t border-[#173D2B]/15 pt-10 sm:grid-cols-4">

          <div className="text-center sm:text-left">
            <h3 className="font-serif text-4xl text-[#173D2B]">
              150<span className="text-[#9A7438]">+</span>
            </h3>

            <p className="mt-2 text-sm text-[#647267]">
              Ayurvedic Products
            </p>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-serif text-4xl text-[#173D2B]">
              8
            </h3>

            <p className="mt-2 text-sm text-[#647267]">
              Product Categories
            </p>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-serif text-4xl text-[#173D2B]">
              Since <span className="text-[#9A7438]">2008</span>
            </h3>

            <p className="mt-2 text-sm text-[#647267]">
              Ayurvedic Manufacturing Journey
            </p>
          </div>
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-4xl text-[#173D2B]">
              100<span className="text-[#9A7438]">+</span>
            </h3>
            <p className="mt-2 text-sm text-[#647267]">Premier Clients</p>
          </div>
        </div>
      </section>
    </>
  );
}

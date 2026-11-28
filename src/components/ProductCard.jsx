import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.div
      key={product.number}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="group rounded-3xl border border-[#173D2B]/10 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs tracking-widest text-[#9A7438]">
          {product.number}
        </span>
        <span className="text-4xl transition duration-300 group-hover:scale-110">
          {product.symbol}
        </span>
      </div>

      <h3 className="mt-8 font-serif text-2xl text-[#173D2B]">
        {product.title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-[#647267]">
        {product.description}
      </p>

      <a
        href="#contact"
        className="mt-7 inline-block text-sm font-semibold text-[#9A7438] transition hover:text-[#173D2B]"
      >
        Enquire About Products →
      </a>
      
    </motion.div>
  );
}

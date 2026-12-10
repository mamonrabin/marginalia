
"use client";

import { motion } from "framer-motion";

const brand = "Titasweb";

const letterVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    rotateX: -60,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const FooterBrand = () => {
  return (
    <footer className=" bg-[#f6eadaf3] relative z-50 px-6 pt-8 md:px-10 md:pt-10">

      {/* BRAND NAME */}
      <div className="mx-auto flex w-full max-w-[1600px] justify-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="flex whitespace-nowrap font-serif text-[18vw] font-normal italic leading-[0.95] tracking-[-0.075em] text-[#994a32] md:text-[19vw]"
          style={{ perspective: 1000 }}
        >
          {brand.split("").map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              variants={letterVariants}
              custom={index}
              transition={{
                delay: index * 0.09,
              }}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </motion.h2>
      </div>

      {/* BOTTOM LINE */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          delay: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto mt-8 h-px w-full max-w-[1600px] origin-left bg-[#d3cabb]"
      />

      {/* FOOTER DETAILS */}
      <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-3 py-5 text-xs text-[#827b70] sm:flex-row sm:items-center">

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          © 2026 Marginalia
        </motion.p>

        <motion.a
          href="mailto:hello@marginalia.example"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.15 }}
          className="transition-colors duration-300 hover:text-[#994a32]"
        >
          hello@marginalia.example
        </motion.a>

      </div>
    </footer>
  );
};

export default FooterBrand;


"use client";

import { motion } from "framer-motion";

const shopLinks = [
  "New in",
  "Fiction",
  "Staff picks",
  "Non-fiction",
  "Journal",
  "Visit us",
];

const helpLinks = [
  "Delivery",
  "Returns",
  "Gift cards",
  "Contact",
];

const Footer = () => {
  return (
    <footer className="w-full bg-[#f6eadaf3] relative z-50 px-6 py-16 text-[#29251f] md:px-10 md:py-20">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-[1.1fr_1.2fr_0.65fr_0.65fr] md:gap-10 lg:gap-16">

        {/* BRAND MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="max-w-[330px] font-serif text-xl leading-[1.5] tracking-[-0.02em] sm:text-[21px]">
            An independent bookshop. Every book on our shelves has been read
            by one of us first.
          </p>
        </motion.div>

        {/* NEWSLETTER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h3 className="font-serif text-2xl tracking-[-0.02em]">
            The reading letter
          </h3>

          <p className="mt-4 max-w-[380px] text-sm leading-[1.6] text-[#827b70]">
            One letter a month: what we are reading, the new arrivals worth
            your evening, and the dates of our readings in the shop.
          </p>

          {/* EMAIL FORM */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-5 flex w-full max-w-[390px] items-center rounded-full border border-[#ded8cc] bg-[#faf8f1] p-1"
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-[#29251f] outline-none placeholder:text-[#89847b]"
            />

            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#29251f] px-5 py-3 text-xs font-medium text-white transition-colors duration-300 hover:bg-[#934c35]"
            >
              Sign up
            </button>
          </form>
        </motion.div>

        {/* SHOP LINKS */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#827b70]">
            Shop
          </h4>

          <ul className="space-y-3">
            {shopLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-[#29251f] transition-colors duration-300 hover:text-[#934c35]"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* HELP & VISIT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#827b70]">
            Help
          </h4>

          <ul className="space-y-3">
            {helpLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-[#29251f] transition-colors duration-300 hover:text-[#934c35]"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* VISIT */}
          <div className="mt-8">
            <h4 className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#827b70]">
              Visit
            </h4>

            <p className="max-w-[240px] text-sm leading-[1.6] text-[#827b70]">
              14 Wisteria Lane. Open every day, ten till seven, and late on
              Thursdays for readings.
            </p>
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;

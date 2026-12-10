"use client";

import { useState } from "react";
import { books } from "@/api/bookApi";
import BookCard from "@/components/card/BookCard";
import { motion, type Variants } from "framer-motion";
import BookDetails from "../hero/BookDetails";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const NewBooks = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedBook, setSelectedBook] = useState<any>(null);

  return (
    <section className="relative w-full overflow-hidden bg-[#f6eadaf3] px-6 py-16 md:px-10 md:py-20">
      <div>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-medium uppercase tracking-widest text-[#934C35]"
        >
          Just in
        </motion.p>

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-1 text-4xl font-medium text-[#262626] md:text-5xl"
          >
            New on the table
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="cursor-pointer text-base text-[#262626] underline transition-all duration-300 hover:text-[#934C35]"
          >
            See all 14
          </motion.p>
        </div>
      </div>

      {/* BOOK GRID */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 md:gap-x-8"
      >
        {books.map((book) => (
          <motion.div key={book.id} variants={itemVariants}>
            <BookCard
              book={book}
              onSelect={setSelectedBook}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* BOOK DETAILS */}
      <BookDetails
        selectedBook={selectedBook}
        setSelectedBook={setSelectedBook}
      />
    </section>
  );
};

export default NewBooks;
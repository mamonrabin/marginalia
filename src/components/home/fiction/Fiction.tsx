
"use client";

import { useMemo, useState } from "react";

import { motion} from "framer-motion";

import { books } from "@/api/bookApi";
import BookDetails from "../hero/BookDetails";
import RightBookShelf from "./RightBookShelf";


type FictionBook = (typeof books)[number] & {
  category?: string;
};

export default function Fiction() {
  const [selectedBook, setSelectedBook] =
    useState<FictionBook | null>(null);

  const [showAll, setShowAll] = useState(false);

  // Get fiction books
  const fictionBooks = useMemo(() => {
    const allBooks = books as FictionBook[];

    const filtered = allBooks.filter(
      (book) =>
        book.category?.toLowerCase() === "fiction",
    );

    // Fallback if category has not been added to bookApi yet
    return filtered.length > 0 ? filtered : allBooks;
  }, []);

  const visibleBooks = showAll
    ? fictionBooks
    : fictionBooks.slice(0, 6);

  return (
    <section className="relative w-full overflow-hidden bg-[#f6eadaf3] py-16 md:py-20">

      {/* MAIN CONTAINER */}
      <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-[260px_1fr] lg:gap-12">

        {/* ==================================
            LEFT CONTENT
        ================================== */}

        <div className="relative z-10 flex flex-col items-start lg:pb-5">

          <motion.h2
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              font-serif italic
              text-[32px]
              leading-tight
              tracking-tight
              text-[#30291f]
              md:text-[36px]
            "
          >
            Fiction
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="
              mt-3 max-w-[220px]
              text-[13px]
              leading-[1.7]
              text-[#847b6e]
            "
          >
            Novels we press into people&lsquo;s hands.
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onClick={() => setShowAll(!showAll)}
            className="
              group mt-5
              text-[12px]
              text-[#393126]
            "
          >
            <span className="border-b border-[#393126] pb-1 transition-colors group-hover:text-[#a45d42]">
              {showAll
                ? "Show less"
                : `See all ${fictionBooks.length}`}
            </span>
          </motion.button>

        </div>

        {/* ==================================
            RIGHT BOOKSHELF
        ================================== */}

        <RightBookShelf visibleBooks={visibleBooks} selectedBook={selectedBook} setSelectedBook={setSelectedBook} />
      </div>

      {/* ==================================
          BOOK DETAILS / OPEN BOOK
      ================================== */}

      <BookDetails
        selectedBook={selectedBook}
        setSelectedBook={setSelectedBook}
      />

    </section>
  );
}

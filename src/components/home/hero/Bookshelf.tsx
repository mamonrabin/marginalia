
"use client";

import { books } from "@/api/bookApi";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface BookshelfProps {
  getOffset: (index: number) => number;
  getBookPosition: (offset: number) => number;
  setSelectedBook: (book: (typeof books)[number]) => void;
  selectBook: (index: number) => void;
  dimensions: {
    cover: number;
    height: number;
    spine: number;
    spineHeight: number;
  };
  activeBook: (typeof books)[number];
  previousBook: () => void;
  nextBook: () => void;
}

const Bookshelf = ({
  getOffset,
  getBookPosition,
  setSelectedBook,
  selectBook,
  dimensions,
  activeBook,
  previousBook,
  nextBook,
}: BookshelfProps) => {
  return (
    <section className="relative mx-auto h-[calc(100svh-68px)] min-h-[490px] max-w-[1250px]">

      {/* BOOK COLLECTION */}
      <div className="absolute inset-x-0 top-[105px] h-[300px]">
        <div
          className="relative mx-auto h-full w-full"
          style={{ perspective: "1400px" }}
        >
          {books.map((book, index) => {
            const offset = getOffset(index);
            const isActive = offset === 0;
            const distance = Math.abs(offset);

            // Keep a compact collection around the active book
            const visible = distance <= 9;

            const position = getBookPosition(offset);

            // Natural book height variations
            const heightVariation = [0, 12, 5, 18, 8][distance % 5];

            // Slight individual rotation for natural bookshelf look
            const rotation = isActive
              ? 0
              : Math.sign(offset) * (distance % 3 === 0 ? 1.2 : 0.3);

            const spineHeight =
              dimensions.spineHeight - heightVariation;

            return (
              <motion.div
                key={book.id}
                initial={false}
                animate={{
                  left: `calc(50% + ${position}px)`,
                  opacity: visible ? 1 : 0,
                  rotateZ: rotation,
                }}
                transition={{
                  left: {
                    type: "spring",
                    stiffness: 115,
                    damping: 24,
                    mass: 0.85,
                  },
                  rotateZ: {
                    duration: 0.35,
                  },
                  opacity: {
                    duration: 0.25,
                  },
                }}
                onClick={() => {
                  if (isActive) {
                    setSelectedBook(book);
                  } else {
                    selectBook(index);
                  }
                }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{
                  zIndex: isActive ? 100 : 50 - distance,
                  transformStyle: "preserve-3d",
                  pointerEvents: visible ? "auto" : "none",
                }}
              >
                {isActive ? (

                  /* =========================
                     ACTIVE BOOK FRONT COVER
                  ========================= */
                  <motion.div
                    initial={false}
                    animate={{
                      y: 0,
                      scale: 1,
                    }}
                    className="relative"
                    style={{
                      width: dimensions.cover,
                      height: dimensions.height,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* BACK COVER THICKNESS */}
                    <div className="absolute inset-y-[3px] -right-[8px] w-[9px] rounded-r-[3px] bg-[#b7a58c] shadow-[5px_5px_12px_rgba(35,20,10,0.25)]" />

                    {/* PAGE EDGES */}
                    <div className="absolute inset-y-[4px] -right-[5px] w-[6px] border-y border-[#d8c7ad] bg-[repeating-linear-gradient(to_bottom,#f4ead8_0px,#f4ead8_2px,#d9cbb6_3px)]" />

                    {/* FRONT COVER */}
                    <div className="absolute inset-0 overflow-hidden rounded-[3px] border border-black/15 bg-[#203e69] shadow-[0_15px_35px_rgba(30,20,10,0.35)]">

                      <Image
                        src={book.cover}
                        alt={book.title}
                        fill
                        priority
                        sizes="(max-width: 768px) 142px, 184px"
                        className="object-cover"
                      />

                      {/* COVER LIGHT */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-black/15" />

                      {/* TOP REFLECTION */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-[25%] bg-gradient-to-b from-white/10 to-transparent" />
                    </div>

                    {/* BOOK DROP SHADOW */}
                    <div className="absolute -bottom-4 left-2 right-0 -z-10 h-5 rounded-full bg-black/30 blur-xl" />
                  </motion.div>

                ) : (

                  /* =========================
                     SIDE BOOK SPINES
                  ========================= */
                  <motion.div
                    initial={false}
                    animate={{
                      height: spineHeight,
                    }}
                    transition={{
                      duration: 0.4,
                      ease: "easeInOut",
                    }}
                    className="relative"
                    style={{
                      width: dimensions.spine,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* SPINE SIDE / LEFT EDGE */}
                    <div
                      className="absolute inset-y-0 left-0 w-[3px]"
                      style={{
                        background: "rgba(0,0,0,0.22)",
                      }}
                    />

                    {/* SPINE BODY */}
                    <div
                      className="absolute inset-0 overflow-hidden border-x border-black/15 shadow-[3px_5px_9px_rgba(20,10,5,0.25)]"
                      style={{
                        backgroundColor: book.color || "#9c8065",
                        backgroundImage: `
                          linear-gradient(
                            90deg,
                            rgba(255,255,255,0.30) 0%,
                            rgba(255,255,255,0.08) 18%,
                            transparent 38%,
                            rgba(0,0,0,0.10) 72%,
                            rgba(0,0,0,0.28) 100%
                          )
                        `,
                      }}
                    >
                      {/* TOP SPINE DETAIL */}
                      <div className="absolute inset-x-[3px] top-[5px] h-px bg-white/40" />

                      {/* BRAND LETTER */}
                      <div className="absolute left-0 right-0 top-[9px] text-center font-serif text-[9px] italic text-white/75">
                        M
                      </div>

                      {/* SPINE TITLE */}
                      <div className="absolute inset-x-0 top-[32px] bottom-[24px] flex justify-center overflow-hidden px-[2px]">
                        <span
                          className="whitespace-nowrap font-serif text-[10px] font-medium text-white/95"
                          style={{
                            writingMode: "vertical-rl",
                            transform: "rotate(180deg)",
                            textShadow: "0 1px 2px rgba(0,0,0,0.3)",
                          }}
                        >
                          {book.title}
                        </span>
                      </div>

                      {/* BOTTOM SPINE DETAILS */}
                      <div className="absolute inset-x-[3px] bottom-[7px] h-px bg-white/35" />

                      <div className="absolute inset-x-0 bottom-[3px] h-px bg-black/15" />
                    </div>

                    {/* RIGHT PAGE EDGE */}
                    <div className="absolute -right-[3px] inset-y-[2px] w-[3px] bg-[#e8ddc9]/90 shadow-[2px_0_3px_rgba(0,0,0,0.15)]" />

                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* =========================
          BOOK INFORMATION
      ========================= */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeBook.id}
          initial={{
            opacity: 0,
            y: 14,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -8,
          }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
          className="absolute left-0 top-[345px] w-full text-center"
        >
          <h2 className="mt-8 font-serif text-[32px] tracking-tight text-[#934c35] md:mt-14 md:text-[39px]">
            {activeBook.title}
          </h2>

          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#967d68]">
            {activeBook.author}
          </p>

          <div className="mx-auto mt-2 h-px w-4 bg-[#c4a78e]/60" />

          <p className="mt-1 text-[12px] text-[#493d32]">
            {activeBook.year} — ${Number(activeBook.price).toFixed(2)}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* =========================
          PREVIOUS BUTTON
      ========================= */}
      <button
        onClick={previousBook}
        aria-label="Previous book"
        className="absolute left-[8%] top-[390px] z-[110] p-2 text-[#9b563d] transition duration-300 hover:-translate-x-1 hover:text-[#673b2d] md:left-[23%]"
      >
        <span className="font-serif text-[28px] font-light">
          ←
        </span>
      </button>

      {/* =========================
          NEXT BUTTON
      ========================= */}
      <button
        onClick={nextBook}
        aria-label="Next book"
        className="absolute right-[8%] top-[390px] z-[110] p-2 text-[#9b563d] transition duration-300 hover:translate-x-1 hover:text-[#673b2d] md:right-[23%]"
      >
        <span className="font-serif text-[28px] font-light">
          →
        </span>
      </button>

    </section>
  );
};

export default Bookshelf;

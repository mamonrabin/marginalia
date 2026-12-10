
"use client";

import { motion, AnimatePresence } from "framer-motion";

interface BookDetailsProps {
  selectedBook: {
    id: string | number;
    title: string;
    author: string;
    description?: string;
    price: string | number;
  } | null;
  setSelectedBook: (book: null) => void;
}

const BookDetails = ({
  selectedBook,
  setSelectedBook,
}: BookDetailsProps) => {
  const closeBook = () => setSelectedBook(null);

  const description =
    selectedBook?.description ||
    "Every story in this book holds a little piece of the world, waiting to be discovered.";

  const firstLetter = description.charAt(0);
  const remainingText = description.slice(1);

  return (
    <AnimatePresence>
      {selectedBook && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          onClick={closeBook}
          className="
            fixed inset-0 z-[200]
            flex items-center justify-center
            bg-[#fff5e7]/75
            px-4 py-10
            backdrop-blur-[2px]
          "
        >
          {/* CLOSE BUTTON */}
          <motion.button
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ delay: 0.15 }}
            onClick={closeBook}
            className="
              absolute right-[4%] top-5
              z-[220]
              rounded-full
              border border-[#e8ddd0]
              bg-[#fffaf4]
              px-5 py-2
              font-serif text-[12px]
              text-[#685345]
              shadow-sm
              transition-colors
              hover:bg-[#39291f]
              hover:text-white
            "
          >
            Close ×
          </motion.button>

          {/* OPEN BOOK */}
          <motion.div
            initial={{
              opacity: 0,
              y: 35,
              scale: 0.92,
              rotateX: 5,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.95,
              rotateX: -3,
            }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="
              relative w-full
              max-w-[580px]
              overflow-hidden
              rounded-[5px]
              bg-[#fffaf4]
              shadow-[0_25px_70px_rgba(73,48,28,0.13)]
            "
          >
            <div className="grid grid-cols-2">

              {/* =========================
                  LEFT PAGE
              ========================= */}
              <motion.div
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="
                  relative
                  flex min-h-[370px]
                  items-center justify-center
                  bg-[#fffaf4]
                  px-3
                  text-center
                "
              >
                {/* PAGE TEXT */}
                <div className="flex flex-col items-center">

                  <p className="
                    font-serif
                    text-[10px]
                    tracking-[0.23em]
                    text-[#887766]
                  ">
                    EX LIBRIS
                  </p>

                  <h2 className="
                    mt-3
                    font-serif italic
                    text-[23px]
                    tracking-tight
                    text-[#955d45]
                    md:text-[25px]
                  ">
                    Titasweb
                  </h2>

                </div>

                {/* CENTER PAGE SHADOW */}
                <div className="
                  pointer-events-none
                  absolute right-0 top-0
                  h-full w-[18px]
                  bg-gradient-to-l
                  from-[#e7d9c8]/30
                  to-transparent
                " />
              </motion.div>

              {/* =========================
                  RIGHT PAGE
              ========================= */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="
                  relative
                  flex min-h-[370px]
                  flex-col justify-center
                  bg-[#fffaf4]
                  px-5 py-9
                  md:px-[38px]
                "
              >
                {/* PAGE CENTER LINE */}
                <div className="
                  pointer-events-none
                  absolute left-0 top-0
                  h-full w-px
                  bg-[#e8ddd0]/50
                " />

                {/* CHAPTER LABEL */}
                <p className="
                  mb-4
                  text-[9px]
                  font-semibold
                  uppercase
                  tracking-[0.24em]
                  text-[#a17b65]
                ">
                  CHAPTER ONE
                </p>

                {/* BOOK DESCRIPTION */}
                <div className="
                  font-serif
                  text-[15px]
                  leading-[1.65]
                  text-[#392e27]
                  md:text-[16px]
                ">
                  <span className="
                    float-left
                    mr-1
                    -mt-1
                    font-serif
                    text-[48px]
                    leading-[0.9]
                    text-[#984b32]
                  ">
                    {firstLetter}
                  </span>

                  {remainingText}
                </div>

                <p className="
                  mt-3
                  font-serif
                  text-[13px]
                  text-[#9a897b]
                ">
                  ...
                </p>

                {/* DIVIDER */}
                <div className="
                  my-3
                  h-px
                  w-full
                  bg-[#e7dcd0]
                " />

                {/* BOOK INFORMATION */}
                <h3 className="
                  font-serif
                  text-[16px]
                  text-[#44362d]
                  md:text-[17px]
                ">
                  {selectedBook.title}
                </h3>

                <p className="
                  mt-1
                  text-[11px]
                  text-[#917c6b]
                ">
                  by {selectedBook.author}
                </p>

                {/* PRICE + ADD TO BAG */}
                <div className="
                  mt-4
                  flex items-center
                  gap-3
                ">
                  <p className="
                    font-serif
                    text-[15px]
                    text-[#392e27]
                  ">
                    ${Number(selectedBook.price).toFixed(2)}
                  </p>

                  <button
                    onClick={() => {
                      // Add your cart functionality here
                    }}
                    className="
                      rounded-full
                      bg-[#171513]
                      px-5 py-2.5
                      text-[10px]
                      font-medium
                      text-white
                      transition-all
                      duration-300
                      hover:bg-[#94523a]
                      hover:shadow-lg
                    "
                  >
                    Add to bag
                  </button>
                </div>
              </motion.div>
            </div>

            {/* BOTTOM BOOK SHADOW */}
            <div className="
              pointer-events-none
              absolute bottom-0 left-0
              h-[3px] w-full
              bg-gradient-to-r
              from-transparent
              via-[#d8c9b8]/40
              to-transparent
            " />

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookDetails;

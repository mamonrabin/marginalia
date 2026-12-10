"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { books } from "@/api/bookApi";

type Book = (typeof books)[number];

interface RightBookShelfProps {
  visibleBooks: Book[];
  selectedBook: Book | null;
  setSelectedBook: (book: Book) => void;
}

const RightBookShelf = ({
  visibleBooks,
  selectedBook,
  setSelectedBook,
}: RightBookShelfProps) => {
  const bookHeights = [
    246, 263, 222, 260, 230, 270, 250, 258, 232, 246, 225, 258,
  ];

  return (
    <div className="relative w-full min-w-0">
      {/* BOOK ROW */}
      <div className="relative overflow-x-auto overflow-y-hidden scrollbar-hide">
        <div
          className="flex min-w-max items-end gap-[5px] px-5 pt-10 md:px-8"
          style={{ perspective: "1200px" }}
        >
          <AnimatePresence mode="popLayout">
            {visibleBooks.map((book, index) => {
              const isSelected = selectedBook?.id === book.id;

              return (
                <motion.button
                  key={book.id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{
                    opacity: selectedBook ? (isSelected ? 1 : 0.35) : 1,
                    y: 0,
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.025,
                    layout: {
                      type: "spring",
                      stiffness: 100,
                      damping: 20,
                    },
                  }}
                  whileHover={
                    !selectedBook
                      ? { y: -12, transition: { duration: 0.3 } }
                      : undefined
                  }
                  onClick={() => setSelectedBook(book)}
                  aria-label={`Open ${book.title}`}
                  className="group relative flex-shrink-0 outline-none"
                  style={{
                    zIndex: isSelected ? 100 : index + 1,
                  }}
                >
                  {/* BOOK */}

                  {/* REALISTIC 3D BOOK */}
                  <div
                    className="relative"
                    style={{
                      width: "100px",
                      height: `clamp(200px, ${bookHeights[index % 12] / 10}vw, ${bookHeights[index % 12]}px)`,
                      perspective: "1000px",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div
                      className="relative flex h-full items-stretch"
                      style={{
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* LEFT BOOK SPINE */}
                      <div
                        className="relative z-20 h-full w-[29px] shrink-0 overflow-hidden border-l border-white/30"
                        style={{
                          backgroundColor: book.color || "#8b7964",
                          backgroundImage: `
          linear-gradient(
            90deg,
            rgba(0,0,0,.25),
            rgba(255,255,255,.24) 35%,
            rgba(0,0,0,.08) 70%,
            rgba(0,0,0,.25)
          )
        `,
                          boxShadow: "inset -2px 0 4px rgba(0,0,0,.16)",
                        }}
                      >
                        {/* SPINE TOP */}
                        <span className="absolute top-[9px] left-0 w-full text-center font-serif italic text-[10px] text-white/80">
                          M
                        </span>

                        {/* SPINE TITLE */}
                        <span
                          className="absolute inset-x-0 top-[35px] bottom-[12px] flex justify-center overflow-hidden whitespace-nowrap font-serif text-[11px] text-white"
                          style={{
                            writingMode: "vertical-rl",
                            transform: "rotate(180deg)",
                          }}
                        >
                          {book.title}
                        </span>

                        {/* SPINE BOTTOM */}
                        <span className="absolute bottom-[9px] left-1 right-1 h-px bg-white/40" />
                      </div>

                      {/* FRONT COVER */}
                    
{/* REALISTIC 3D TOME */}
<div
  className="relative z-10 h-full w-[94px] shrink-0"
  style={{
    perspective: "1000px",
    transformStyle: "preserve-3d",
    ["--t" as string]: "14px",
    ["--bw" as string]: "65px",
    ["--bh" as string]: "100%",
    ["--spine" as string]: book.color || "#8b7964",
    ["--spine-ink" as string]: "#f5ead6",
  }}
>
  {/* BOOK BOX */}
  <div
    className="relative h-full w-full"
    style={{
      transformStyle: "preserve-3d",
      transform: "rotateY(-8deg)",
    }}
  >
    {/* SPINE */}
    <div
      className="absolute flex flex-col items-center justify-between overflow-hidden"
      style={{
        top: 0,
        left: "calc(50% - 7px)",
        width: "14px",
        height: "100%",
        transform: "rotateY(-90deg) translateZ(32.5px)",
        background: `
          linear-gradient(
            90deg,
            rgba(0,0,0,.25),
            var(--spine) 40%,
            rgba(255,255,255,.15)
          )
        `,
        color: "var(--spine-ink)",
        padding: "12px 0",
        boxShadow:
          "inset 2px 0 3px #ffffff2e, inset -2px 0 3px #00000040",
      }}
    >
      {/* SPINE TITLE */}
      <span
        className="overflow-hidden whitespace-nowrap font-serif"
        style={{
          writingMode: "vertical-rl",
          fontSize: "10px",
          maxHeight: "75%",
        }}
      >
        {book.title}
      </span>

      {/* SPINE NUMBER */}
      <span className="font-serif text-[8px]">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>

    {/* FRONT COVER */}
    <div
      className="absolute inset-0 overflow-hidden rounded-[2px_5px_5px_2px]"
      style={{
        transform: "translateZ(7px)",
        background: "var(--spine)",
        boxShadow: "inset 4px 0 6px -3px #00000059",
        backfaceVisibility: "hidden",
      }}
    >
      <Image
        src={book.cover}
        alt={book.title}
        fill
        sizes="800px"
        className="object-cover"
        priority={index < 3}
      />

      {/* FRONT LIGHTING */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #00000038 0%, #ffffff26 2.5%, transparent 7%, transparent 85%, #00000014)",
        }}
      />
    </div>

    {/* BACK COVER */}
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        transform: "rotateY(180deg) translateZ(7px)",
        background: "var(--spine)",
        backfaceVisibility: "hidden",
      }}
    >
      <Image
        src={book.cover}
        alt={`${book.title} back`}
        fill
        sizes="800px"
        className="object-cover"
      />
    </div>

    {/* RIGHT SIDE / PAGE THICKNESS */}
    <div
      className="absolute overflow-hidden"
      style={{
        top: "2px",
        bottom: "2px",
        left: "calc(50% - 7px)",
        width: "14px",
        transform: "rotateY(90deg) translateZ(29px)",
        background:
          "repeating-linear-gradient(90deg, #f6f0e3 0px, #e8dfcc 1px, #f6f0e3 2px)",
        boxShadow: "inset 0 0 4px rgba(0,0,0,.15)",
      }}
    />

    {/* TOP PAGE EDGE */}
    <div
      className="absolute left-0"
      style={{
        top: "-7px",
        width: "65px",
        height: "14px",
        transform: "rotateX(90deg)",
        background:
          "repeating-linear-gradient(0deg, #f6f0e3 0px, #e8dfcc 1px, #f6f0e3 2px)",
      }}
    />

    {/* BOTTOM PAGE EDGE */}
    <div
      className="absolute left-0"
      style={{
        bottom: "-7px",
        width: "65px",
        height: "14px",
        transform: "rotateX(-90deg)",
        background:
          "repeating-linear-gradient(0deg, #f6f0e3 0px, #e8dfcc 1px, #f6f0e3 2px)",
      }}
    />

    {/* BOOK SHADOW */}
    <div
      className="absolute -bottom-3 left-1 right-1 h-3 rounded-full"
      style={{
        background:
          "radial-gradient(ellipse, rgba(0,0,0,.35), transparent 70%)",
        filter: "blur(5px)",
        transform: "translateZ(-5px)",
      }}
    />
  </div>
</div>


               

                      {/* BOTTOM SHADOW */}
                      <div className="absolute -bottom-2 left-1 right-0 -z-10 h-3 rounded-full bg-black/20 blur-md" />
                    </div>
                  </div>

                  {/* HOVER LABEL */}
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-[120] -translate-x-1/2 whitespace-nowrap bg-[#fffaf0] px-3 py-1.5 font-serif text-[11px] text-[#69523e] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    {book.title}
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* WOODEN SHELF */}
      <div className="relative z-20 h-[25px] w-full border-t border-[#d5c09c] bg-[#d7c4a4] shadow-[0_5px_10px_rgba(72,48,25,0.12)]">
        {/* WOOD TEXTURE */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0px,transparent_80px,rgba(117,83,48,0.08)_81px,transparent_83px)]" />

        {/* TOP EDGE */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-white/40" />

        {/* BOTTOM EDGE */}
        <div className="absolute inset-x-0 bottom-0 h-[5px] bg-[#bda681]/50" />
      </div>
    </div>
  );
};

export default RightBookShelf;


"use client";

import { useEffect, useState, type MouseEvent } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import { books } from "@/api/bookApi";
import bgImage from "@/asserts/images/reading-room.webp";

import Navbar from "../../header/Navbar";
import Bookshelf from "./Bookshelf";
import BookDetails from "./BookDetails";

type Book = (typeof books)[number];

export default function BookShowcase() {
  const [activeIndex, setActiveIndex] = useState(8);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // ==================================
  // RESPONSIVE BOOK DIMENSIONS
  // ==================================

  const [dimensions, setDimensions] = useState({
    cover: 184,
    spine: 27,
    height: 278,
    spineHeight: 248,
  });

  useEffect(() => {
    const updateDimensions = () => {
      const mobile = window.innerWidth < 768;

      setDimensions(
        mobile
          ? {
              cover: 142,
              spine: 21,
              height: 214,
              spineHeight: 190,
            }
          : {
              cover: 184,
              spine: 27,
              height: 278,
              spineHeight: 248,
            },
      );
    };

    updateDimensions();

    window.addEventListener("resize", updateDimensions);

    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // ==================================
  // SMOOTH MOUSE PARALLAX
  // ==================================

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth horizontal movement
  const smoothX = useSpring(mouseX, {
    stiffness: 45,
    damping: 20,
    mass: 0.8,
  });

  // Smooth vertical movement
  const smoothY = useSpring(mouseY, {
    stiffness: 45,
    damping: 20,
    mass: 0.8,
  });

  // Mouse movement
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 768) return;

    const x =
      (event.clientX / window.innerWidth - 0.5) * -35;

    const y =
      (event.clientY / window.innerHeight - 0.5) * -25;

    mouseX.set(x);
    mouseY.set(y);
  };

  // Reset background position
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // ==================================
  // BOOK NAVIGATION
  // ==================================

  if (!books.length) return null;

  const currentIndex =
    ((activeIndex % books.length) + books.length) % books.length;

  const activeBook = books[currentIndex];

  const nextBook = () => {
    setActiveIndex((prev) => (prev + 1) % books.length);
  };

  const previousBook = () => {
    setActiveIndex((prev) => (prev - 1 + books.length) % books.length);
  };

  const selectBook = (index: number) => {
    setActiveIndex(index);
  };

  // ==================================
  // BOOK OFFSET
  // ==================================

  const getOffset = (index: number) => {
    let offset = index - currentIndex;

    if (offset > books.length / 2) {
      offset -= books.length;
    }

    if (offset < -books.length / 2) {
      offset += books.length;
    }

    return offset;
  };

  // ==================================
  // BOOK POSITION
  // ==================================

  const getBookPosition = (offset: number) => {
    if (offset === 0) return 0;

    const direction = Math.sign(offset);
    const distance = Math.abs(offset);

    return (
      direction *
      (
        dimensions.cover / 2 +
        dimensions.spine / 2 +
        (distance - 1) * dimensions.spine
      )
    );
  };

  // ==================================
  // RENDER
  // ==================================

  return (
    <main
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="
        relative min-h-screen
        overflow-hidden
        bg-[#e9d4b9]
        text-[#513b2d]
        cursor-grab
      "
    >

      {/* ==================================
          SMOOTH PARALLAX BACKGROUND
      ================================== */}

      <motion.div
        className="
          pointer-events-none
          fixed -inset-[35px]
          z-0
          bg-cover
          bg-center
          bg-no-repeat
          will-change-transform
          cursor-grab
        "
        style={{
          backgroundImage: `url('${bgImage.src}')`,
          x: smoothX,
          y: smoothY,
        }}
      />

      {/* LIGHT ATMOSPHERE */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          z-[1]
          bg-[#fff0d9]/25
        "
      />

      {/* CENTER LIGHT */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          z-[2]
          bg-[radial-gradient(ellipse_at_center,rgba(255,245,224,0.30)_0%,rgba(255,238,214,0.12)_45%,rgba(72,40,20,0.08)_100%)]
        "
      />

      {/* BOTTOM FOG */}
      <div
        className="
          pointer-events-none
          absolute inset-x-0 bottom-0
          z-10
          h-[38%]
          bg-gradient-to-t
          from-[#f6eadd]/95
          via-[#f6eadd]/55
          to-transparent
        "
      />

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <div className="relative z-20 min-h-screen">

        {/* NAVBAR */}
        <Navbar />

        {/* TOP LABEL */}
        <div className="absolute left-0 top-[82px] w-full text-center">
          <p
            className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-[#946044]
              md:text-[11px]
              md:tracking-[0.28em]
            "
          >
            Independent Booksellers · Since 1987
          </p>
        </div>

        {/* ==================================
            BOOKSHELF
        ================================== */}

        <Bookshelf
          getOffset={getOffset}
          getBookPosition={getBookPosition}
          setSelectedBook={setSelectedBook}
          selectBook={selectBook}
          dimensions={dimensions}
          activeBook={activeBook}
          previousBook={previousBook}
          nextBook={nextBook}
        />

        {/* ==================================
            BOTTOM TIMELINE
        ================================== */}

        <div
          className="
            absolute md:bottom-[10px] bottom-[100px]
            left-5 right-5
            z-30
            md:left-12 md:right-12 
          "
        >
          {/* TIMELINE LINE */}
          <div className="relative h-px bg-[#8c765e]/40">

            {/* TIMELINE MARKERS */}
            <div className="absolute inset-0 flex justify-between">
              {books.map((book) => (
                <span
                  key={book.id}
                  className="h-[7px] w-px bg-[#9d8a75]/50"
                />
              ))}
            </div>

            {/* ACTIVE MARKER */}
            <motion.div
              animate={{
                left: `${
                  books.length > 1
                    ? (currentIndex / (books.length - 1)) * 100
                    : 0
                }%`,
              }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
              }}
              className="
                absolute -top-[6px]
                flex
                -translate-x-1/2
                items-center
                justify-center
              "
            >
              <div
                className="
                  h-[12px] w-[12px]
                  rounded-full
                  border border-[#b36a4b]
                  bg-[#a45a3b]
                  shadow-[0_0_0_4px_rgba(164,90,59,0.12)]
                "
              />
            </motion.div>
          </div>

          {/* CLICKABLE TIMELINE */}
          <div className="absolute inset-x-0 -top-3 flex justify-between">
            {books.map((book, index) => (
              <button
                key={book.id}
                onClick={() => selectBook(index)}
                aria-label={`Select ${book.title}`}
                className="h-7 flex-1"
              />
            ))}
          </div>
        </div>

        {/* ==================================
            BOOK DETAILS MODAL
        ================================== */}

        <BookDetails
          selectedBook={selectedBook}
          setSelectedBook={setSelectedBook}
        />

      </div>
    </main>
  );
}

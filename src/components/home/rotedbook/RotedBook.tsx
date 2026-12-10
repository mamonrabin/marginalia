
"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

import front from "@/asserts/images/salt.webp";
import back from "@/asserts/images/salt-back.webp";

const RotedBook = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Track section scroll progress
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth scroll motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 20,
    mass: 0.5,
  });

  // BOOK ROTATION
  const rotateY = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, 90, 180, 270, 360]
  );

  // Book movement
  const bookY = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [20, -10, 20]
  );

  const bookScale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [0.9, 1.05, 0.9]
  );

  // Book shadow
  const shadowScale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [0.75, 1.1, 0.75]
  );

  const shadowOpacity = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [0.2, 0.4, 0.2]
  );

  // TEXT ANIMATIONS
  // Every element starts at 50% opacity.
  // Each becomes fully visible at a different scroll position.

  const eyebrowOpacity = useTransform(
    smoothProgress,
    [0, 0.12],
    [0.5, 1]
  );

  const titleOpacity = useTransform(
    smoothProgress,
    [0.05, 0.2],
    [0.5, 1]
  );

  const subtitleOpacity = useTransform(
    smoothProgress,
    [0.12, 0.28],
    [0.5, 1]
  );

  const quoteOpacity = useTransform(
    smoothProgress,
    [0.2, 0.38],
    [0.5, 1]
  );

  const authorOpacity = useTransform(
    smoothProgress,
    [0.3, 0.48],
    [0.5, 1]
  );

  const buttonOpacity = useTransform(
    smoothProgress,
    [0.4, 0.6],
    [0.5, 1]
  );

  // Text movement
  const eyebrowY = useTransform(
    smoothProgress,
    [0, 0.12],
    [15, 0]
  );

  const titleY = useTransform(
    smoothProgress,
    [0.05, 0.2],
    [20, 0]
  );

  const subtitleY = useTransform(
    smoothProgress,
    [0.12, 0.28],
    [15, 0]
  );

  const quoteY = useTransform(
    smoothProgress,
    [0.2, 0.38],
    [20, 0]
  );

  const authorY = useTransform(
    smoothProgress,
    [0.3, 0.48],
    [15, 0]
  );

  const buttonY = useTransform(
    smoothProgress,
    [0.4, 0.6],
    [20, 0]
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#f6eadaf3] text-[#262626]"
    >
      {/* STICKY CONTENT */}
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden px-6 py-12 md:px-10">

        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-20">

          {/* ================================= */}
          {/* LEFT - 3D ROTATING BOOK */}
          {/* ================================= */}

          <div className="relative flex min-h-[430px] items-center justify-center">

            {/* FLOOR SHADOW */}
            <motion.div
              className="absolute bottom-[45px] h-8 w-52 rounded-full"
              style={{
                scaleX: shadowScale,
                opacity: shadowOpacity,
                background:
                  "radial-gradient(ellipse, rgba(50,35,20,.45), transparent 70%)",
                filter: "blur(9px)",
              }}
            />

            {/* BOOK CONTAINER */}
            <motion.div
              className="relative z-10"
              style={{
                width: 190,
                height: 300,
                y: bookY,
                scale: bookScale,
                perspective: 1200,
              }}
            >

              {/* ROTATING BOOK BODY */}
              <motion.div
                className="absolute inset-0"
                style={{
                  rotateY,
                  transformStyle: "preserve-3d",
                  transformOrigin: "center center",
                }}
              >

                {/* FRONT COVER */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-r-[4px]"
                  style={{
                    transform: "translateZ(10px)",
                    backfaceVisibility: "hidden",
                    background: "#9bb09c",
                    boxShadow:
                      "inset 5px 0 8px -5px rgba(0,0,0,.35), 3px 4px 12px rgba(0,0,0,.12)",
                  }}
                >
                  <Image
                    src={front}
                    alt="The Salt Orchard front cover"
                    fill
                    priority
                    sizes="190px"
                    className="object-cover"
                  />

                  {/* FRONT COVER LIGHT */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(0,0,0,.24), rgba(255,255,255,.14) 3%, transparent 12%, transparent 85%, rgba(0,0,0,.14))",
                    }}
                  />
                </div>

                {/* BACK COVER */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-l-[4px]"
                  style={{
                    transform: "rotateY(180deg) translateZ(10px)",
                    backfaceVisibility: "hidden",
                    background: "#9bb09c",
                    boxShadow:
                      "inset -5px 0 8px -5px rgba(0,0,0,.3)",
                  }}
                >
                  <Image
                    src={back}
                    alt="The Salt Orchard back cover"
                    fill
                    sizes="190px"
                    className="object-cover"
                  />

                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(0,0,0,.14), transparent 12%, transparent 88%, rgba(0,0,0,.2))",
                    }}
                  />
                </div>

                {/* LEFT SPINE */}
                <div
                  className="absolute inset-y-0"
                  style={{
                    left: "calc(50% - 10px)",
                    width: 20,
                    transform: "rotateY(-90deg) translateZ(95px)",
                    background:
                      "linear-gradient(90deg, #526d5b, #91a994 45%, #607d68)",
                    boxShadow:
                      "inset 2px 0 4px rgba(255,255,255,.2), inset -2px 0 5px rgba(0,0,0,.2)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <span className="absolute left-1/2 top-5 -translate-x-1/2 font-serif text-xs italic text-white/80">
                    M
                  </span>
                </div>

                {/* RIGHT PAGE THICKNESS */}
                <div
                  className="absolute inset-y-[3px]"
                  style={{
                    left: "calc(50% - 10px)",
                    width: 20,
                    transform: "rotateY(90deg) translateZ(85px)",
                    background:
                      "repeating-linear-gradient(90deg, #f8f0df 0px, #e8dfcc 1px, #f8f0df 2px)",
                    boxShadow: "inset 0 0 5px rgba(0,0,0,.12)",
                  }}
                />

                {/* TOP PAGES */}
                <div
                  className="absolute left-0"
                  style={{
                    top: -10,
                    width: 190,
                    height: 20,
                    transform: "rotateX(90deg)",
                    background:
                      "repeating-linear-gradient(0deg, #f8f0df 0px, #e8dfcc 1px, #f8f0df 2px)",
                  }}
                />

                {/* BOTTOM PAGES */}
                <div
                  className="absolute bottom-[-10px] left-0"
                  style={{
                    width: 190,
                    height: 20,
                    transform: "rotateX(-90deg)",
                    background:
                      "repeating-linear-gradient(0deg, #f8f0df 0px, #e8dfcc 1px, #f8f0df 2px)",
                  }}
                />

              </motion.div>
            </motion.div>
          </div>

          {/* ================================= */}
          {/* RIGHT - EDITORIAL CONTENT */}
          {/* ================================= */}

          <div className="mx-auto w-full max-w-[440px]">

            {/* EYEBROW */}
            <motion.p
              style={{
                opacity: eyebrowOpacity,
                y: eyebrowY,
              }}
              className="mb-5 text-[9px] font-medium uppercase tracking-[0.3em] text-[#a17b58]"
            >
              A story worth holding
            </motion.p>

            {/* TITLE */}
            <motion.h2
              style={{
                opacity: titleOpacity,
                y: titleY,
              }}
              className="font-serif text-4xl leading-[1.1] tracking-[-0.04em] md:text-5xl"
            >
              The Salt Orchard
            </motion.h2>

            {/* SUBTITLE */}
            <motion.p
              style={{
                opacity: subtitleOpacity,
                y: subtitleY,
              }}
              className="mt-3 font-serif text-sm italic text-[#8c7865]"
            >
              A novel by Mila Raskin
            </motion.p>

            {/* QUOTE */}
            <motion.div
              style={{
                opacity: quoteOpacity,
                y: quoteY,
              }}
              className="mt-12 flex gap-4"
            >
              <span className="font-serif text-4xl leading-none text-[#b16f4f]">
                “
              </span>

              <p className="font-serif text-[15px] leading-[1.9] text-[#75695e]">
                I read this in one sitting on the shop floor,
                with the fire going and dawn breaking. It is a
                book that makes you feel slightly lost, but in
                a deeply right way. Beautifully written, and a
                story I will want to give away to everyone.
              </p>
            </motion.div>

            {/* AUTHOR */}
            <motion.p
              style={{
                opacity: authorOpacity,
                y: authorY,
              }}
              className="mt-6 text-[9px] uppercase tracking-[0.2em] text-[#a17b58]"
            >
              — A reader&apos;s note
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              style={{
                opacity: buttonOpacity,
                y: buttonY,
              }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <button className="rounded-full border border-[#b9a58c] px-7 py-3 text-[10px] uppercase tracking-[0.16em] transition-all duration-300 hover:bg-[#e9dcc9]">
                Read more
              </button>

              <button className="rounded-full bg-[#262626] px-7 py-3 text-[10px] uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#80644b]">
                Discover the book
              </button>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default RotedBook;

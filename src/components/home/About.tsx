
"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import shopfront from "@/asserts/images/shopfront.webp";

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // IMAGE: 30% TO 100% WIDTH
  const imageWidth = useTransform(
    scrollYProgress,
    [0, 0.75],
    ["30vw", "100vw"]
  );

  const imageHeight = useTransform(
    scrollYProgress,
    [0, 0.75],
    ["78vh", "100vh"]
  );

  const imageLeft = useTransform(
    scrollYProgress,
    [0, 0.75],
    ["11vw", "0vw"]
  );

  const imageTop = useTransform(
    scrollYProgress,
    [0, 0.75],
    ["11vh", "0vh"]
  );

  const imageRadius = useTransform(
    scrollYProgress,
    [0, 0.75],
    ["14px", "0px"]
  );

  // TEXT FADES OUT AS IMAGE EXPANDS
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55],
    [1, 0.8, 0]
  );

  const contentX = useTransform(
    scrollYProgress,
    [0, 0.55],
    [0, 100]
  );

  return (
    <section
      ref={sectionRef}
      className="relative h-[220vh] bg-[#f6eadaf3]"
    >
      {/* STICKY ANIMATION AREA */}
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden ">

        {/* SHOP IMAGE */}
        <motion.div
          style={
            reduceMotion
              ? {}
              : {
                  width: imageWidth,
                  height: imageHeight,
                  left: imageLeft,
                  top: imageTop,
                  borderRadius: imageRadius,
                }
          }
          className="absolute z-10 overflow-hidden will-change-[width,height,left,top]"
        >
          <Image
            src={shopfront}
            alt="Beautiful bookstore storefront"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* CONTENT */}
        <motion.div
          style={
            reduceMotion
              ? {}
              : {
                  opacity: contentOpacity,
                  x: contentX,
                }
          }
          className="absolute right-[8%] top-1/2 z-0 w-[38%] -translate-y-1/2"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#934C35]">
            Visit the shop
          </p>

          <h2 className="font-serif text-4xl leading-[1.08] tracking-[-0.04em] text-[#29251f] lg:text-[58px]">
            Come in, stay a while.
          </h2>

          <p className="mt-7 max-w-[440px] text-sm leading-[1.8] text-[#827b70] lg:text-base">
            Two floors of books under the wisteria, a reading chair by every
            window and coffee on the counter. Readings every Thursday at seven.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#934C35]">
                Address
              </p>

              <p className="font-serif text-base leading-relaxed text-[#29251f] lg:text-lg">
                14 Wisteria Lane
                <br />
                Old Town
              </p>
            </div>

            <div>
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#934C35]">
                Hours
              </p>

              <p className="font-serif text-base leading-relaxed text-[#29251f] lg:text-lg">
                Every day, 10 – 7
                <br />
                Thursdays until 9
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;

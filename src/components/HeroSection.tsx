"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_SLIDES, HeroSlide } from "@/data/store";
import { DoubleChevronIcon } from "./Icons";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface HeroSectionProps {
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onShopNow: (slide: HeroSlide) => void;
}

const CUSTOMER_AVATARS = [
  "/images/avatar-1.jpg",
  "/images/avatar-2.jpg",
  "/images/avatar-3.jpg",
];

export default function HeroSection({
  activeSlideIndex,
  onSelectSlide,
  onShopNow,
}: HeroSectionProps) {
  const activeSlide = HERO_SLIDES[activeSlideIndex] ?? HERO_SLIDES[0];

  const [firstLine, ...restWords] = activeSlide.title.split(" ");
  const secondLine = restWords.join(" ");

  return (
    <motion.section
      id="hero"
      initial={{ height: "100vh" }}
      animate={{ height: "85vh" }}
      transition={{ duration: 1.05, delay: 0.45, ease: LUXURY_EASE }}
      className="relative w-full min-h-[620px] lg:max-h-[790px] flex flex-col lg:flex-row overflow-hidden bg-gradient-to-br from-[#8D6353] via-[#754E40] to-[#593A2E]"
    >
      {/* Left 61% Terracotta-Brown Panel */}
      <div className="relative w-full lg:w-[61%] text-white px-6 sm:px-10 lg:px-14 pt-24 pb-14 lg:py-20 flex flex-col justify-between min-h-[520px] lg:min-h-full">
        {/* Main Hero Typography & CTA — sweeps in from off-screen left after brief initial tiny-bag beat */}
        <div className="my-auto max-w-md z-10 pt-4 lg:pt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id + "-text"}
              initial={{ x: "-62vw" }}
              animate={{ x: 0 }}
              exit={{ x: -32, opacity: 0 }}
              transition={{ duration: 1.15, delay: 0.42, ease: LUXURY_EASE }}
            >
              <h1 className="font-display text-[64px] sm:text-[82px] lg:text-[92px] xl:text-[102px] leading-[0.9] tracking-[-0.01em] font-semibold uppercase">
                <span className="block">{firstLine}</span>
                {secondLine && <span className="block">{secondLine}</span>}
              </h1>

              <p className="mt-5 font-mono-tech text-[10.5px] sm:text-[11px] leading-[1.7] tracking-[0.11em] uppercase text-white/85 max-w-[360px]">
                {activeSlide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dual-segment SHOP NOW button */}
          <motion.div
            initial={{ x: "-62vw" }}
            animate={{ x: 0 }}
            transition={{ duration: 1.15, delay: 0.48, ease: LUXURY_EASE }}
            className="mt-7"
          >
            <motion.button
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => onShopNow(activeSlide)}
              className="group inline-flex items-stretch border border-white/80 cursor-pointer shadow-sm hover:shadow-md transition-all"
            >
              <span className="bg-white text-[#4E352B] font-mono-tech text-[11px] font-medium tracking-[0.16em] uppercase px-6 py-3 group-hover:bg-[#F5F3EE] transition-colors">
                SHOP NOW
              </span>
              <span className="bg-[#6A4537] text-white px-3.5 flex items-center justify-center border-l border-white/40 group-hover:bg-[#4E352B] transition-colors">
                <DoubleChevronIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Social Proof Row */}
        <motion.div
          initial={{ x: "-62vw" }}
          animate={{ x: 0 }}
          transition={{ duration: 1.15, delay: 0.54, ease: LUXURY_EASE }}
          className="mt-8 lg:mt-0 flex items-center gap-3.5 z-10"
        >
          <div className="flex -space-x-2.5">
            {CUSTOMER_AVATARS.map((src, idx) => (
              <div
                key={src}
                className="w-9 h-9 rounded-full border-2 border-white/90 overflow-hidden bg-[#5A3E36]"
              >
                <img
                  src={src}
                  alt={`Happy customer ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <div>
            <div className="font-display text-lg sm:text-xl leading-none font-semibold tracking-wide">
              120K+
            </div>
            <div className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-white/80 mt-0.5">
              HAPPY CUSTOMERS
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right 39% Clean White Panel — slides smoothly in from x: 100% */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 1.1, delay: 0.35, ease: LUXURY_EASE }}
        className="relative w-full lg:w-[39%] bg-white px-6 py-8 lg:py-0 lg:px-10 flex lg:flex-col items-center lg:items-end justify-center gap-4 lg:gap-5"
      >
        {/* Mobile/Tablet active image */}
        <div className="lg:hidden w-full flex justify-center pb-4">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeSlide.id + "-mobile"}
              src={activeSlide.image}
              alt={activeSlide.title}
              initial={{ scale: 0.08 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.75, opacity: 0 }}
              transition={{ duration: 1.15, delay: 0.25, ease: LUXURY_EASE }}
              className="w-64 h-64 sm:w-80 sm:h-80 object-contain drop-shadow-[0_24px_30px_rgba(62,40,32,0.22)]"
            />
          </AnimatePresence>
        </div>

        {/* Vertical Thumbnail Selector Rail — starts as tiny dots, scales up with white panel */}
        <div className="flex lg:flex-col items-center justify-center gap-3.5 sm:gap-4 z-20 lg:mt-14">
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeSlideIndex;
            return (
              <motion.button
                key={slide.id}
                type="button"
                initial={{ scale: 0.08 }}
                animate={{ scale: isSelected ? 1.05 : 1 }}
                transition={{
                  duration: 1.15,
                  delay: 0.34 + idx * 0.035,
                  ease: LUXURY_EASE,
                }}
                whileHover={{ scale: 1.09 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectSlide(idx)}
                aria-label={`Preview ${slide.title}`}
                className={`group relative w-14 h-14 sm:w-16 sm:h-16 p-1.5 bg-white transition-shadow duration-300 cursor-pointer flex items-center justify-center ${
                  isSelected
                    ? "ring-2 ring-[#754E40] shadow-md"
                    : "ring-1 ring-black/5 opacity-75 hover:opacity-100 hover:ring-[#754E40]/50"
                }`}
              >
                <img
                  src={slide.thumb}
                  alt={slide.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Desktop Center Floating Hero Product — starts tiny slightly right on full brown canvas, scales and glides left into seam */}
      <div className="hidden lg:flex pointer-events-none absolute inset-y-0 left-[58%] -translate-x-1/2 items-center justify-center z-20 w-[440px] xl:w-[510px] pt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id + "-desktop"}
            initial={{ scale: 0.08, x: 88 }}
            animate={{ scale: 1, x: 0 }}
            exit={{ scale: 0.72, opacity: 0 }}
            transition={{ duration: 1.2, delay: 0.35, ease: LUXURY_EASE }}
            className="w-full flex items-center justify-center origin-center"
          >
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              className="w-full h-[370px] xl:h-[430px] object-contain drop-shadow-[0_32px_40px_rgba(45,26,18,0.28)]"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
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
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoad(false), 1900);
    return () => clearTimeout(timer);
  }, []);

  const [firstLine, ...restWords] = activeSlide.title.split(" ");
  const secondLine = restWords.join(" ");

  /* Scroll-linked parallax while scrolling down past the Hero */
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScrollRaw } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScroll = useSpring(heroScrollRaw, {
    stiffness: 160,
    damping: 26,
    mass: 0.2,
  });
  const scrollTextY = useTransform(heroScroll, [0, 1], [0, -70]);
  const scrollBagY = useTransform(heroScroll, [0, 1], [0, 90]);
  const scrollBagScale = useTransform(heroScroll, [0, 1], [1, 0.9]);
  const scrollThumbsY = useTransform(heroScroll, [0, 1], [0, -40]);

  /* Interactive pointer parallax over the hero stage */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springMouseX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springMouseY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const bagTiltRotate = useTransform(springMouseX, [-1, 1], [-2.5, 2.5]);
  const bagOffsetX = useTransform(springMouseX, [-1, 1], [-14, 14]);
  const bagOffsetY = useTransform(springMouseY, [-1, 1], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.section
      ref={heroRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ height: "100vh" }}
      animate={{ height: "85vh" }}
      transition={{ duration: 1.05, delay: 0.45, ease: LUXURY_EASE }}
      className="relative w-full min-h-[620px] flex flex-col lg:flex-row overflow-hidden bg-gradient-to-br from-[#8D6353] via-[#754E40] to-[#593A2E]"
    >
      {/* Left 61% Terracotta-Brown Panel */}
      <motion.div
        style={{ y: scrollTextY }}
        className="relative w-full lg:w-[61%] text-white px-6 sm:px-10 lg:px-14 pt-24 pb-14 lg:py-20 flex flex-col justify-between min-h-[520px] lg:min-h-full will-change-transform"
      >
        {/* Main Hero Typography & CTA — line-by-line staggered sweep from off-screen left */}
        <div className="my-auto max-w-md z-10 pt-4 lg:pt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id + "-text"}
              exit={{ x: -32, opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <h1 className="font-display text-[64px] sm:text-[82px] lg:text-[92px] xl:text-[104px] leading-[0.9] tracking-[-0.01em] font-semibold uppercase">
                <motion.span
                  initial={{ x: isInitialLoad ? "-64vw" : -36, opacity: isInitialLoad ? 1 : 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    duration: isInitialLoad ? 1.1 : 0.45,
                    delay: isInitialLoad ? 0.36 : 0,
                    ease: LUXURY_EASE,
                  }}
                  className="block"
                >
                  {firstLine}
                </motion.span>
                {secondLine && (
                  <motion.span
                    initial={{ x: isInitialLoad ? "-64vw" : -36, opacity: isInitialLoad ? 1 : 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: isInitialLoad ? 1.12 : 0.45,
                      delay: isInitialLoad ? 0.43 : 0.05,
                      ease: LUXURY_EASE,
                    }}
                    className="block"
                  >
                    {secondLine}
                  </motion.span>
                )}
              </h1>

              <motion.p
                initial={{ x: isInitialLoad ? "-64vw" : -24, opacity: isInitialLoad ? 1 : 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  duration: isInitialLoad ? 1.12 : 0.45,
                  delay: isInitialLoad ? 0.5 : 0.1,
                  ease: LUXURY_EASE,
                }}
                className="mt-5 font-mono-tech text-[10.5px] sm:text-[11px] leading-[1.7] tracking-[0.11em] uppercase text-white/85 max-w-[360px]"
              >
                {activeSlide.subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Dual-segment SHOP NOW button */}
          <motion.div
            initial={{ x: "-64vw" }}
            animate={{ x: 0 }}
            transition={{ duration: 1.12, delay: 0.57, ease: LUXURY_EASE }}
            className="mt-7"
          >
            <motion.button
              whileHover={{ x: 4, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => onShopNow(activeSlide)}
              className="group relative overflow-hidden inline-flex items-stretch border border-white/80 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="bg-white text-[#4E352B] font-mono-tech text-[11px] font-medium tracking-[0.16em] uppercase px-6 py-3 group-hover:bg-[#F5F3EE] transition-colors">
                SHOP NOW
              </span>
              <span className="bg-[#6A4537] text-white px-3.5 flex items-center justify-center border-l border-white/40 group-hover:bg-[#4E352B] transition-colors">
                <DoubleChevronIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Social Proof Row */}
        <motion.div
          initial={{ x: "-64vw" }}
          animate={{ x: 0 }}
          transition={{ duration: 1.12, delay: 0.64, ease: LUXURY_EASE }}
          className="mt-8 lg:mt-0 flex items-center gap-3.5 z-10"
        >
          <div className="flex -space-x-2.5">
            {CUSTOMER_AVATARS.map((src, idx) => (
              <motion.div
                key={src}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.9 + idx * 0.08,
                  ease: LUXURY_EASE,
                }}
                className="w-9 h-9 rounded-full border-2 border-white/90 overflow-hidden bg-[#5A3E36]"
              >
                <img
                  src={src}
                  alt={`Happy customer ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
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
      </motion.div>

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
              initial={{
                scale: isInitialLoad ? 0.08 : 0.84,
                opacity: isInitialLoad ? 1 : 0,
              }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.78, opacity: 0 }}
              transition={{
                duration: isInitialLoad ? 1.15 : 0.45,
                delay: isInitialLoad ? 0.25 : 0,
                ease: LUXURY_EASE,
              }}
              className="w-64 h-64 sm:w-80 sm:h-80 object-contain drop-shadow-[0_24px_30px_rgba(62,40,32,0.22)]"
            />
          </AnimatePresence>
        </div>

        {/* Vertical Thumbnail Selector Rail — starts as tiny dots, scales up with white panel */}
        <motion.div
          style={{ y: scrollThumbsY }}
          className="flex lg:flex-col items-center justify-center gap-3.5 sm:gap-4 z-20 lg:mt-14 will-change-transform"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeSlideIndex;
            return (
              <motion.button
                key={slide.id}
                type="button"
                initial={{ scale: 0.08 }}
                animate={{ scale: isSelected ? 1.06 : 1 }}
                transition={{
                  duration: 1.15,
                  delay: 0.35 + idx * 0.04,
                  ease: LUXURY_EASE,
                }}
                whileHover={{ scale: 1.12, x: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectSlide(idx)}
                aria-label={`Preview ${slide.title}`}
                className={`group relative w-14 h-14 sm:w-16 sm:h-16 p-1.5 bg-white transition-shadow duration-300 cursor-pointer flex items-center justify-center ${
                  isSelected
                    ? "shadow-md"
                    : "ring-1 ring-black/5 opacity-75 hover:opacity-100"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-thumb-active-ring"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="pointer-events-none absolute inset-0 ring-2 ring-[#754E40]"
                  />
                )}
                <img
                  src={slide.thumb}
                  alt={slide.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </motion.button>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Desktop Center Floating Hero Product — tiny beat on full brown stage, zooms + glides into seam, responds to mouse & scroll */}
      <motion.div
        style={{ y: scrollBagY, scale: scrollBagScale }}
        className="hidden lg:flex pointer-events-none absolute inset-y-0 left-[58%] -translate-x-1/2 items-center justify-center z-20 w-[440px] xl:w-[510px] pt-10 will-change-transform"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id + "-desktop"}
            initial={{
              scale: isInitialLoad ? 0.08 : 0.84,
              x: isInitialLoad ? 96 : 24,
              opacity: isInitialLoad ? 1 : 0,
            }}
            animate={{ scale: 1, x: 0, opacity: 1 }}
            exit={{ scale: 0.78, opacity: 0 }}
            transition={{
              duration: isInitialLoad ? 1.2 : 0.55,
              delay: isInitialLoad ? 0.35 : 0,
              ease: LUXURY_EASE,
            }}
            className="w-full flex items-center justify-center origin-center"
          >
            <motion.div
              style={{
                x: bagOffsetX,
                y: bagOffsetY,
                rotate: bagTiltRotate,
              }}
              className="w-full flex items-center justify-center will-change-transform"
            >
              <motion.img
                src={activeSlide.image}
                alt={activeSlide.title}
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full h-[370px] xl:h-[430px] object-contain drop-shadow-[0_32px_40px_rgba(45,26,18,0.28)]"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}

"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  CATEGORIES,
  FEATURES,
  TESTIMONIALS,
  LATEST_ARRIVALS,
  BEST_SELLERS,
  Product,
} from "@/data/store";
import { ArrivalCard, BestSellerCard } from "./ProductCard";
import { CategoryIcon, DoubleChevronIcon } from "./Icons";

const SPRING_CFG = { stiffness: 170, damping: 28, mass: 0.22 };

interface StoreSectionsProps {
  selectedCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenShopCatalog: () => void;
  onOpenContact: () => void;
}

export default function StoreSections({
  selectedCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onOpenShopCatalog,
  onOpenContact,
}: StoreSectionsProps) {
  /* ---------------- Section 2: Latest Arrivals (scroll-scrubbed) ---------------- */
  const arrivalsRef = useRef<HTMLElement>(null);
  const { scrollYProgress: arrivalsRaw } = useScroll({
    target: arrivalsRef,
    offset: ["start end", "start 0.35"],
  });
  const arrivalsP = useSpring(arrivalsRaw, SPRING_CFG);
  const arrivalsHeadingX = useTransform(arrivalsP, [0, 1], [-56, 0]);
  const arrivalsBtnX = useTransform(arrivalsP, [0, 1], [56, 0]);
  const arrivalCardY0 = useTransform(arrivalsP, [0, 1], [44, 0]);
  const arrivalCardY1 = useTransform(arrivalsP, [0.04, 1], [60, 0]);
  const arrivalCardY2 = useTransform(arrivalsP, [0.08, 1], [76, 0]);
  const arrivalCardY3 = useTransform(arrivalsP, [0.12, 1], [92, 0]);
  const arrivalCardYs = [
    arrivalCardY0,
    arrivalCardY1,
    arrivalCardY2,
    arrivalCardY3,
  ];

  /* ---------------- Section 3: Categories horizontal scroll glide ---------------- */
  const categoriesRef = useRef<HTMLElement>(null);
  const { scrollYProgress: catRaw } = useScroll({
    target: categoriesRef,
    offset: ["start end", "end start"],
  });
  const catP = useSpring(catRaw, SPRING_CFG);
  const catRowX = useTransform(catP, [0, 1], [64, -64]);

  /* ---------------- Section 4: Best Sellers (scroll-scrubbed) ---------------- */
  const bestRef = useRef<HTMLElement>(null);
  const { scrollYProgress: bestRaw } = useScroll({
    target: bestRef,
    offset: ["start end", "start 0.32"],
  });
  const bestP = useSpring(bestRaw, SPRING_CFG);
  const bestHeadingX = useTransform(bestP, [0, 1], [-120, 0]);
  const bestBtnX = useTransform(bestP, [0, 1], [120, 0]);
  const bestCardY0 = useTransform(bestP, [0, 1], [54, 0]);
  const bestCardY1 = useTransform(bestP, [0.05, 1], [72, 0]);
  const bestCardY2 = useTransform(bestP, [0.1, 1], [90, 0]);
  const bestCardYs = [bestCardY0, bestCardY1, bestCardY2];
  const bestImgScale = useTransform(bestP, [0, 1], [1.08, 1]);

  /* ---------------- Section 5: Interior Architectural Banner ---------------- */
  const bannerRef = useRef<HTMLElement>(null);
  const { scrollYProgress: bannerRaw } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });
  const bannerP = useSpring(bannerRaw, SPRING_CFG);
  const bannerY = useTransform(bannerP, [0, 1], ["-8%", "8%"]);
  const bannerScale = useTransform(bannerP, [0, 0.5, 1], [1.1, 1.03, 1.0]);

  /* ------- Section 6: Better Shopping (exact scrubbed slide-in & scroll-out) ------- */
  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress: aboutRaw } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const aboutP = useSpring(aboutRaw, SPRING_CFG);
  const aboutLeftX = useTransform(
    aboutP,
    [0, 0.38, 0.6, 0.96],
    ["-46vw", "0vw", "0vw", "-32vw"]
  );
  const chairY = useTransform(aboutP, [0, 0.38, 1], [115, 0, -24]);
  const chairX = useTransform(aboutP, [0, 0.36], [56, 0]);
  const deskY = useTransform(aboutP, [0, 0.4, 1], [145, 0, 26]);
  const deskX = useTransform(aboutP, [0, 0.38], [36, 0]);

  /* ---------------- Section 7: Testimonials (scroll-scrubbed rise) ---------------- */
  const reviewsRef = useRef<HTMLElement>(null);
  const { scrollYProgress: reviewsRaw } = useScroll({
    target: reviewsRef,
    offset: ["start end", "start 0.32"],
  });
  const reviewsP = useSpring(reviewsRaw, SPRING_CFG);
  const reviewsHeadingY = useTransform(reviewsP, [0, 1], [34, 0]);
  const reviewY0 = useTransform(reviewsP, [0, 1], [65, 0]);
  const reviewY1 = useTransform(reviewsP, [0.06, 1], [105, 0]);
  const reviewY2 = useTransform(reviewsP, [0.12, 1], [145, 0]);
  const reviewYs = [reviewY0, reviewY1, reviewY2];

  /* --------- Section 8: CTA Card (exact letter-by-letter horizontal scrub) --------- */
  const ctaRef = useRef<HTMLElement>(null);
  const { scrollYProgress: ctaFullRaw } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"],
  });
  const ctaBgY = useTransform(ctaFullRaw, [0, 1], ["-7%", "7%"]);

  const { scrollYProgress: ctaEnterRaw } = useScroll({
    target: ctaRef,
    offset: ["start end", "center center"],
  });
  const ctaP = useSpring(ctaEnterRaw, SPRING_CFG);
  const ctaTextX = useTransform(ctaP, [0, 1], ["-105%", "0%"]);
  const ctaBtnX = useTransform(ctaP, [0, 1], ["110%", "0%"]);

  return (
    <>
      {/* SECTION 2: DISCOVER OUR LATEST ARRIVALS TODAY */}
      <section
        ref={arrivalsRef}
        id="arrivals"
        className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 sm:pt-18 pb-14 overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <motion.h2
            style={{ x: arrivalsHeadingX }}
            className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.02] font-semibold tracking-tight text-[#4E352B] uppercase will-change-transform"
          >
            <span className="block">DISCOVER OUR LATEST</span>
            <span className="block">ARRIVALS TODAY</span>
          </motion.h2>

          <motion.button
            style={{ x: arrivalsBtnX }}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onOpenShopCatalog}
            className="group self-start sm:self-auto inline-flex items-stretch border border-[#4E352B] cursor-pointer will-change-transform"
          >
            <span className="bg-[#5A3E33] text-white font-mono-tech text-[10.5px] font-medium tracking-[0.15em] uppercase px-5 py-3 group-hover:bg-[#4E352B] transition-colors">
              SHOP NEW ARRIVALS
            </span>
            <span className="bg-white text-[#4E352B] px-3 flex items-center justify-center border-l border-[#4E352B]/20 group-hover:bg-[#F5F3EE] transition-colors">
              <DoubleChevronIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LATEST_ARRIVALS.map((product, index) => (
            <ArrivalCard
              key={product.id}
              product={product}
              y={arrivalCardYs[index]}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* SECTION 3: EXPLORE EVERY PRODUCT CATEGORY */}
      <section
        ref={categoriesRef}
        id="categories"
        className="w-full py-12 sm:py-16 overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-semibold tracking-tight text-[#4E352B] uppercase text-center mb-10">
            EXPLORE EVERY PRODUCT CATEGORY
          </h2>
        </div>

        <div className="w-full overflow-hidden">
          <motion.div
            style={{ x: catRowX }}
            className="flex items-stretch justify-start xl:justify-center gap-4 px-6 sm:px-10 overflow-x-auto no-scrollbar pb-2 will-change-transform"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    onSelectCategory(active ? null : cat.id);
                    onOpenShopCatalog();
                  }}
                  className={`group shrink-0 w-[166px] sm:w-[184px] aspect-[1/1.05] bg-white border transition-shadow duration-300 flex flex-col items-center justify-between py-6 px-3 cursor-pointer ${
                    active
                      ? "border-[#4E352B] shadow-md"
                      : "border-[#4E352B]/8 hover:border-[#7C5445]/40 hover:shadow-sm"
                  }`}
                >
                  <div className="flex-1 flex items-center justify-center">
                    <CategoryIcon
                      icon={cat.icon}
                      className="w-11 h-11 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#5A3E33] text-center">
                    {cat.label}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: EXPLORE PRODUCTS EVERYONE LOVES MOST */}
      <section
        ref={bestRef}
        id="best-sellers"
        className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-16 sm:pb-20 overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <motion.h2
            style={{ x: bestHeadingX }}
            className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.02] font-semibold tracking-tight text-[#4E352B] uppercase will-change-transform"
          >
            <span className="block">EXPLORE PRODUCTS</span>
            <span className="block">EVERYONE LOVES MOST</span>
          </motion.h2>

          <motion.button
            style={{ x: bestBtnX }}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onOpenShopCatalog}
            className="group self-start sm:self-auto inline-flex items-stretch border border-[#4E352B] cursor-pointer will-change-transform"
          >
            <span className="bg-[#5A3E33] text-white font-mono-tech text-[10.5px] font-medium tracking-[0.15em] uppercase px-5 py-3 group-hover:bg-[#4E352B] transition-colors">
              VIEW ALL
            </span>
            <span className="bg-white text-[#4E352B] px-3 flex items-center justify-center border-l border-[#4E352B]/20 group-hover:bg-[#F5F3EE] transition-colors">
              <DoubleChevronIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BEST_SELLERS.map((product, index) => (
            <BestSellerCard
              key={product.id}
              product={product}
              y={bestCardYs[index]}
              imageScale={bestImgScale}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      {/* SECTION 5: FULL-WIDTH ARCHITECTURAL INTERIOR BANNER WITH SCROLL PARALLAX */}
      <section ref={bannerRef} className="w-full overflow-hidden">
        <div className="relative w-full h-[320px] sm:h-[440px] lg:h-[540px] bg-[#D8CFC5] overflow-hidden">
          <motion.img
            style={{ y: bannerY, scale: bannerScale }}
            src="/images/banner-interior.jpg"
            alt="VESORA architectural interior collection"
            className="w-full h-[116%] -mt-[4%] object-cover object-center will-change-transform"
          />
        </div>
      </section>

      {/* SECTION 6: BETTER SHOPPING STARTS RIGHT HERE — scroll-scrubbed horizontal & vertical collage */}
      <section
        ref={aboutRef}
        id="about"
        className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-24 overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column sweeps in from far left in sync with scroll */}
          <motion.div
            style={{ x: aboutLeftX }}
            className="lg:col-span-5 will-change-transform"
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.02] font-semibold tracking-tight text-[#4E352B] uppercase mb-10">
              <span className="block">BETTER SHOPPING</span>
              <span className="block">STARTS RIGHT HERE</span>
            </h2>

            <div className="space-y-7">
              {FEATURES.map((feat) => (
                <div key={feat.title} className="max-w-sm">
                  <h3 className="font-display text-base sm:text-lg font-semibold tracking-wide text-[#4E352B] uppercase">
                    {feat.title}
                  </h3>
                  <p className="mt-1 font-mono-tech text-[10px] leading-[1.7] tracking-[0.1em] uppercase text-[#7A6860]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column rises/slides with dual parallax */}
          <div className="lg:col-span-7 relative flex justify-end items-center min-h-[400px] sm:min-h-[480px]">
            {/* Larger tall chair photo on the right */}
            <motion.div
              style={{ y: chairY, x: chairX }}
              className="w-[74%] sm:w-[68%] aspect-[4/4.6] overflow-hidden bg-[#E5DDD4] shadow-sm will-change-transform"
            >
              <img
                src="/images/feature-chair.jpg"
                alt="Sculptural espresso molded shell chair"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Smaller sunlit workspace desk overlapping bottom-left */}
            <motion.div
              style={{ y: deskY, x: deskX }}
              className="absolute left-0 sm:left-4 bottom-0 sm:bottom-6 w-[48%] sm:w-[43%] aspect-square overflow-hidden bg-[#DCD2C7] shadow-lg border-4 border-[#F5F3EE] will-change-transform"
            >
              <img
                src="/images/feature-desk.jpg"
                alt="Sunlit oak desk studio corner"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7: LOVED PRODUCTS, TRUSTED BY HAPPY CUSTOMERS */}
      <section
        ref={reviewsRef}
        id="reviews"
        className="w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 pb-20 sm:pb-24 overflow-hidden"
      >
        <motion.h2
          style={{ y: reviewsHeadingY }}
          className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.02] font-semibold tracking-tight text-[#4E352B] uppercase text-center mb-12 will-change-transform"
        >
          <span className="block">LOVED PRODUCTS, TRUSTED</span>
          <span className="block">BY HAPPY CUSTOMERS</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              style={{ y: reviewYs[idx] }}
              className="bg-white p-7 sm:p-8 flex flex-col justify-between min-h-[300px] border border-[#4E352B]/6 will-change-transform"
            >
              {/* Top row: Avatar left, large faint quote glyph right */}
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 overflow-hidden bg-[#E5DDD4]">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className="font-display text-[84px] leading-[0.65] text-[#F1EEE9] select-none"
                  aria-hidden="true"
                >
                  &rdquo;
                </span>
              </div>

              {/* Quote */}
              <p className="mt-6 font-display text-[17px] sm:text-[19px] leading-[1.35] font-medium tracking-wide text-[#4E352B] uppercase">
                &ldquo; {item.quote} &rdquo;
              </p>

              {/* Author */}
              <div className="mt-8">
                <div className="font-display text-base font-semibold tracking-wide text-[#4E352B] uppercase">
                  {item.author}
                </div>
                <div className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#8E7C74] mt-0.5">
                  {item.role}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* SECTION 8: FULL-WIDTH LIFESTYLE CTA BANNER — scroll-scrubbed horizontal text slide */}
      <section
        ref={ctaRef}
        className="relative w-full py-16 sm:py-24 lg:py-28 px-6 sm:px-10 overflow-hidden bg-[#D9D2CA]"
      >
        <motion.img
          style={{ y: ctaBgY }}
          src="/images/cta-team.jpg"
          alt="Discover curated fashion at VESORA"
          className="absolute inset-0 w-full h-[116%] -top-[8%] object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-black/15" />

        <div className="relative z-10 max-w-[920px] mx-auto bg-white px-7 sm:px-12 py-10 sm:py-14 flex flex-col md:flex-row md:items-end justify-between gap-8 shadow-xl overflow-hidden">
          <motion.div
            style={{ x: ctaTextX }}
            className="max-w-md will-change-transform"
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[0.98] font-semibold tracking-tight text-[#4E352B] uppercase">
              <span className="block">SHOP MORE, DISCOVER</span>
              <span className="block">MORE, LOVE MORE</span>
            </h2>
            <p className="mt-4 font-mono-tech text-[10px] leading-[1.7] tracking-[0.11em] uppercase text-[#7A6860]">
              READY TO DISCOVER SOMETHING NEW? EXPLORE OUR CAREFULLY CURATED
              COLLECTION OF FASHION.
            </p>
          </motion.div>

          <motion.button
            style={{ x: ctaBtnX }}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onOpenContact}
            className="group self-start md:self-end inline-flex items-stretch border border-[#4E352B] cursor-pointer shrink-0 will-change-transform"
          >
            <span className="bg-[#5A3E33] text-white font-mono-tech text-[10.5px] font-medium tracking-[0.15em] uppercase px-6 py-3 group-hover:bg-[#4E352B] transition-colors">
              CONTACT US
            </span>
            <span className="bg-white text-[#4E352B] px-3 flex items-center justify-center border-l border-[#4E352B]/20 group-hover:bg-[#F5F3EE] transition-colors">
              <DoubleChevronIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </motion.button>
        </div>
      </section>
    </>
  );
}

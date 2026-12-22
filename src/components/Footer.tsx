"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const SPRING_CFG = { stiffness: 170, damping: 28, mass: 0.22 };

interface FooterProps {
  onOpenContact: () => void;
}

export default function Footer({ onOpenContact }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress: rawProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end 0.96"],
  });
  const p = useSpring(rawProgress, SPRING_CFG);

  const topRowY = useTransform(p, [0, 0.5], [44, 0]);
  const navX = useTransform(p, [0, 0.5], [48, 0]);
  const wordmarkY = useTransform(p, [0.3, 0.92], ["100%", "0%"]);
  const socialX = useTransform(p, [0.3, 0.92], [48, 0]);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="w-full bg-[#F5F3EE] pt-16 sm:pt-20 pb-8 border-t border-[#4E352B]/10 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Top Row: Thumbnail + Contact Info + Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left studio image */}
          <motion.div
            style={{ y: topRowY }}
            className="md:col-span-4 will-change-transform"
          >
            <div className="w-full max-w-[300px] aspect-[16/10] overflow-hidden bg-[#E5DDD4]">
              <img
                src="/images/feature-desk.jpg"
                alt="VESORA Atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Center Contact Block */}
          <motion.div
            style={{ y: topRowY }}
            className="md:col-span-5 will-change-transform"
          >
            <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#7A6860] mb-2">
              LET&apos;S TALK
            </p>
            <a
              href="mailto:info@vesora.com"
              className="inline-block font-display text-3xl sm:text-4xl lg:text-[46px] leading-none font-semibold tracking-tight text-[#4E352B] uppercase underline decoration-[2.5px] underline-offset-[6px] hover:text-[#7C5445] transition-colors"
            >
              INFO@VESORA.COM
            </a>
            <p className="mt-4 font-display text-xl sm:text-2xl font-medium tracking-wide text-[#5A3E33]">
              +489 123 4567 890
            </p>
          </motion.div>

          {/* Right Stacked Footer Navigation */}
          <motion.div
            style={{ x: navX, y: topRowY }}
            className="md:col-span-3 md:flex md:justify-end will-change-transform"
          >
            <nav aria-label="Footer navigation" className="flex flex-col gap-1.5">
              {[
                { label: "HOME", href: "#hero" },
                { label: "NEW ARRIVALS", href: "#arrivals" },
                { label: "CATEGORY", href: "#categories" },
                { label: "BEST SELLERS", href: "#best-sellers" },
                { label: "REVIEWS", href: "#reviews" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-display text-lg sm:text-[21px] leading-[1.2] font-medium tracking-wide text-[#4E352B] uppercase hover:text-[#7C5445] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={onOpenContact}
                className="text-left font-display text-lg sm:text-[21px] leading-[1.2] font-medium tracking-wide text-[#4E352B] uppercase hover:text-[#7C5445] transition-colors cursor-pointer"
              >
                CONTACT US
              </button>
            </nav>
          </motion.div>
        </div>

        {/* Bottom Row: Giant VESORA wordmark rising from clipped mask in direct sync with scroll */}
        <div className="mt-12 sm:mt-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="select-none overflow-hidden">
            <motion.span
              style={{ y: wordmarkY }}
              className="block font-display text-[92px] sm:text-[150px] lg:text-[210px] leading-[0.8] font-bold tracking-[-0.02em] text-[#55382E] uppercase will-change-transform"
            >
              VESORA
            </motion.span>
          </div>

          <motion.div
            style={{ x: socialX }}
            className="flex flex-col gap-1.5 pb-2 md:min-w-[140px] will-change-transform"
          >
            {[
              { label: "LINKEDIN", href: "https://linkedin.com" },
              { label: "INSTAGRAM", href: "https://instagram.com" },
              { label: "FACEBOOK", href: "https://facebook.com" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-lg sm:text-[21px] leading-[1.2] font-medium tracking-wide text-[#4E352B] uppercase hover:text-[#7C5445] transition-colors"
              >
                {social.label}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}

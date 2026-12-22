"use client";

import React from "react";
import { motion, MotionValue } from "framer-motion";
import { Product } from "@/data/store";
import { HeartIcon } from "./Icons";

interface ArrivalCardProps {
  product: Product;
  y?: MotionValue<number> | number;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function ArrivalCard({
  product,
  y = 0,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: ArrivalCardProps) {
  return (
    <motion.article style={{ y }} className="group flex flex-col will-change-transform">
      {/* Square white image frame */}
      <div className="relative aspect-square w-full bg-white overflow-hidden flex items-center justify-center p-6 border border-[#4E352B]/5">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="w-full h-full flex items-center justify-center cursor-pointer"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-[82%] h-[82%] object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={`Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 p-1.5 rounded-full transition-all cursor-pointer ${
            isWishlisted
              ? "text-[#7C5445] bg-[#F5F3EE] opacity-100"
              : "text-[#7A6860] bg-white/80 opacity-0 group-hover:opacity-100 hover:text-[#4E352B]"
          }`}
        >
          <HeartIcon className="w-4 h-4" filled={isWishlisted} />
        </button>

        {/* Subtle Add to Cart bar on hover */}
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="absolute bottom-3 left-3 right-3 py-2 bg-[#4E352B] text-white font-mono-tech text-[10px] tracking-[0.16em] uppercase opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 cursor-pointer hover:bg-[#3D2820]"
        >
          ADD TO CART
        </button>
      </div>

      {/* Product info below on cream bg */}
      <div className="pt-3.5 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-left font-display text-[17px] sm:text-[18px] tracking-wide font-semibold text-[#4E352B] uppercase hover:text-[#7C5445] transition-colors cursor-pointer"
        >
          {product.name}
        </button>

        <div className="flex items-baseline gap-2 font-mono-tech text-[11px]">
          <span className="font-semibold text-[#4E352B]">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-[#9A8A83] line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {typeof product.stockLeft === "number" && (
          <p className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#7A6860] mt-0.5">
            {String(product.stockLeft).padStart(2, "0")} ITEM LEFT
          </p>
        )}
      </div>
    </motion.article>
  );
}

interface BestSellerCardProps {
  product: Product;
  y?: MotionValue<number> | number;
  imageScale?: MotionValue<number> | number;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function BestSellerCard({
  product,
  y = 0,
  imageScale = 1,
  onAddToCart,
  onQuickView,
}: BestSellerCardProps) {
  return (
    <motion.article
      style={{ y }}
      className="group relative aspect-[4/4.35] w-full overflow-hidden bg-[#DDD5CC] will-change-transform"
    >
      <motion.img
        style={{ scale: imageScale }}
        src={product.image}
        alt={product.name}
        onClick={() => onQuickView(product)}
        className="w-full h-full object-cover cursor-pointer transition-transform duration-700 group-hover:scale-105 will-change-transform"
      />

      {/* Top gradient & bottom gradient scrims for crisp readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/65" />

      {/* Top row: BEST SELLERS tag + ADD TO CART button */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/95">
          {product.tag ?? "BEST SELLERS"}
        </span>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={() => onAddToCart(product)}
          className="bg-white text-[#4E352B] font-mono-tech text-[10px] font-medium tracking-[0.14em] uppercase px-3.5 py-2 shadow-sm hover:bg-[#4E352B] hover:text-white transition-colors cursor-pointer"
        >
          ADD TO CART
        </motion.button>
      </div>

      {/* Bottom text overlay */}
      <div className="absolute bottom-5 left-5 right-5 text-white">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-left font-display text-2xl sm:text-[26px] leading-tight font-semibold tracking-wide uppercase hover:underline cursor-pointer"
        >
          {product.name}
        </button>
        <div className="mt-1 flex items-baseline gap-2.5 font-mono-tech text-xs">
          <span className="font-semibold text-white">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-white/65 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/data/store";
import { SearchIcon, HeartIcon, CartIcon, UserIcon } from "./Icons";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchResults: Product[];
  onSelectProduct: (product: Product) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  activeNav: string;
}

const NAV_ITEMS = [
  { label: "HERO", href: "#hero" },
  { label: "SHOP", href: "#arrivals" },
  { label: "BEST SELLERS", href: "#best-sellers" },
  { label: "ABOUT US", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

export default function Header({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectProduct,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  activeNav,
}: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="absolute top-0 left-0 right-0 z-40 overflow-visible">
      <div className="w-full flex flex-col lg:flex-row items-stretch">
        {/* Left side over terracotta-brown panel — staggered drop-in as hero settles */}
        <div className="w-full lg:w-[61%] px-6 sm:px-10 lg:px-14 py-5 flex items-center justify-between lg:justify-start gap-8">
          <motion.div
            initial={{ y: -72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.9, ease: LUXURY_EASE }}
          >
            <Link
              href="#hero"
              className="font-display text-2xl sm:text-[26px] font-semibold tracking-wider text-white uppercase select-none"
            >
              VESORA
            </Link>
          </motion.div>

          <nav className="hidden md:flex items-center gap-6 lg:gap-7 ml-2">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeNav === item.label;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ y: -64, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.96 + idx * 0.045,
                    ease: LUXURY_EASE,
                  }}
                  className={`font-mono-tech text-[11px] tracking-[0.14em] uppercase transition-colors relative py-1 group ${
                    isActive
                      ? "text-white font-medium"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-white"
                    />
                  ) : (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-white/70 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  )}
                </motion.a>
              );
            })}
          </nav>

          {/* Mobile right actions */}
          <div className="flex md:hidden items-center gap-4 text-white">
            <button
              type="button"
              onClick={onOpenCart}
              className="relative p-1"
              aria-label="Open cart"
            >
              <CartIcon className="w-5 h-5" />
              <span className="absolute -top-1 -right-1.5 w-4 h-4 rounded-full bg-[#D94A4A] text-[10px] font-mono-tech text-white flex items-center justify-center">
                {cartCount}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="font-mono-tech text-[11px] tracking-widest uppercase border border-white/40 px-2.5 py-1"
            >
              {mobileMenuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>

        {/* Right side over white panel */}
        <motion.div
          initial={{ y: -72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 1.05, ease: LUXURY_EASE }}
          className="hidden lg:flex w-[39%] px-8 xl:px-12 py-5 items-center justify-end gap-6"
        >
          {/* Search input with live dropdown */}
          <div ref={searchRef} className="relative flex-1 max-w-[260px]">
            <div className="flex items-center border-b border-[#4E352B]/25 pb-1.5 focus-within:border-[#4E352B] transition-colors">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search bags, collection.."
                className="w-full bg-transparent text-[11px] font-mono-tech text-[#4E352B] placeholder:text-[#8E7C74] focus:outline-none"
                aria-label="Search products"
              />
              <SearchIcon className="w-4 h-4 text-[#4E352B] shrink-0 ml-2" />
            </div>

            <AnimatePresence>
              {searchFocused && searchQuery.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="absolute right-0 top-full mt-2 w-72 bg-white border border-[#4E352B]/15 shadow-xl z-50 max-h-80 overflow-y-auto"
                >
                  {searchResults.length === 0 ? (
                    <p className="p-4 text-[11px] font-mono-tech uppercase text-[#7A6860]">
                      No products found for &ldquo;{searchQuery}&rdquo;
                    </p>
                  ) : (
                    <div className="divide-y divide-[#4E352B]/10">
                      {searchResults.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => {
                            onSelectProduct(product);
                            setSearchFocused(false);
                          }}
                          className="w-full flex items-center gap-3 p-3 text-left hover:bg-[#F5F3EE] transition-colors"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-11 h-11 object-cover bg-[#F5F3EE] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-display text-sm tracking-wide text-[#4E352B] uppercase truncate">
                              {product.name}
                            </p>
                            <p className="font-mono-tech text-[11px] text-[#7A6860]">
                              ${product.price.toFixed(2)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Utility icons */}
          <div className="flex items-center gap-5 text-[#4E352B]">
            <motion.button
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={onOpenWishlist}
              className="relative p-1 hover:text-[#7C5445] transition-colors cursor-pointer"
              aria-label="Open wishlist"
            >
              <HeartIcon className="w-[18px] h-[18px]" filled={wishlistCount > 0} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#7C5445] text-[9px] font-mono-tech text-white flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={onOpenCart}
              className="relative p-1 hover:text-[#7C5445] transition-colors cursor-pointer"
              aria-label="Open shopping cart"
            >
              <CartIcon className="w-[18px] h-[18px]" />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#C94848] text-[9px] font-mono-tech font-medium text-white flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={onOpenAccount}
              className="p-1 hover:text-[#7C5445] transition-colors cursor-pointer"
              aria-label="Account"
            >
              <UserIcon className="w-[18px] h-[18px]" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="md:hidden bg-[#4E352B] text-white px-6 py-5 border-t border-white/15 space-y-4 shadow-xl overflow-hidden"
          >
            <div className="flex items-center border-b border-white/25 pb-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search bags, collection.."
                className="w-full bg-transparent text-xs font-mono-tech text-white placeholder:text-white/60 focus:outline-none"
              />
              <SearchIcon className="w-4 h-4 text-white/80 ml-2" />
            </div>
            <nav className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono-tech text-xs tracking-[0.16em] uppercase text-white/90 hover:text-white py-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

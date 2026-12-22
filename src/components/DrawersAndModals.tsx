"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product, ALL_PRODUCTS, CATEGORIES } from "@/data/store";
import { CloseIcon, HeartIcon } from "./Icons";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

export interface CartItem {
  product: Product;
  quantity: number;
}

/* -------------------------------------------------------------------------- */
/*                                CART DRAWER                                 */
/* -------------------------------------------------------------------------- */
interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
      setCheckedOut(false);
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-md bg-[#F5F3EE] h-full flex flex-col shadow-2xl border-l border-[#4E352B]/15"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#4E352B]/15 bg-white">
              <h2 className="font-display text-2xl font-semibold tracking-wide text-[#4E352B] uppercase">
                SHOPPING BAG ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
                aria-label="Close bag"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {checkedOut ? (
                <div className="bg-white p-8 text-center border border-[#4E352B]/10 my-10">
                  <p className="font-display text-2xl font-semibold text-[#4E352B] uppercase">
                    ORDER CONFIRMED
                  </p>
                  <p className="mt-2 font-mono-tech text-[11px] uppercase text-[#7A6860]">
                    THANK YOU FOR SHOPPING WITH VESORA. YOUR PIECES ARE BEING
                    PREPARED.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="text-center py-16">
                  <p className="font-display text-xl text-[#4E352B] uppercase">
                    YOUR BAG IS EMPTY
                  </p>
                  <p className="mt-2 font-mono-tech text-[11px] uppercase text-[#7A6860]">
                    EXPLORE OUR NEW ARRIVALS AND BEST SELLERS TO ADD PIECES.
                  </p>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 bg-white p-4 border border-[#4E352B]/8"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 object-cover bg-[#F5F3EE] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[#4E352B] uppercase truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          className="font-mono-tech text-[10px] uppercase text-[#8E7C74] hover:text-[#C94848] cursor-pointer"
                        >
                          REMOVE
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#4E352B]/25">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="px-2.5 py-1 text-xs font-mono-tech text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 text-xs font-mono-tech text-[#4E352B]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            className="px-2.5 py-1 text-xs font-mono-tech text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-mono-tech text-xs font-semibold text-[#4E352B]">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && !checkedOut && (
              <div className="p-6 bg-white border-t border-[#4E352B]/15 space-y-4">
                <div className="flex items-center justify-between font-mono-tech text-xs uppercase">
                  <span className="text-[#7A6860]">SUBTOTAL</span>
                  <span className="text-base font-semibold text-[#4E352B]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="font-mono-tech text-[10px] uppercase text-[#8E7C74]">
                  FREE SHIPPING &amp; HASSLE-FREE RETURNS INCLUDED.
                </p>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#5A3E33] text-white font-mono-tech text-xs tracking-[0.16em] uppercase hover:bg-[#4E352B] transition-colors cursor-pointer"
                >
                  PROCEED TO CHECKOUT
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/*                              QUICK VIEW MODAL                              */
/* -------------------------------------------------------------------------- */
interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: QuickViewModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-2xl bg-white grid grid-cols-1 sm:grid-cols-2 overflow-hidden shadow-2xl border border-[#4E352B]/15"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 z-20 p-1.5 bg-white/90 text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
              aria-label="Close product preview"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <div className="bg-[#F5F3EE] flex items-center justify-center p-6 aspect-square sm:aspect-auto">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full max-h-[340px] object-contain"
              />
            </div>

            <div className="p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#7C5445]">
                  {product.category}
                </span>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#4E352B] uppercase">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-3 font-mono-tech text-sm">
                  <span className="font-semibold text-[#4E352B]">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-[#9A8A83] line-through text-xs">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {typeof product.stockLeft === "number" && (
                  <p className="mt-2 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#7A6860]">
                    {String(product.stockLeft).padStart(2, "0")} ITEM LEFT IN
                    STOCK
                  </p>
                )}

                <p className="mt-5 font-mono-tech text-[11px] leading-[1.7] text-[#6E5D55]">
                  {product.description}
                </p>
              </div>

              <div className="mt-8 flex items-stretch gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="flex-1 py-3 bg-[#5A3E33] text-white font-mono-tech text-[11px] tracking-[0.15em] uppercase hover:bg-[#4E352B] transition-colors cursor-pointer"
                >
                  ADD TO CART
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  className="px-3.5 border border-[#4E352B]/25 text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
                  aria-label="Toggle wishlist"
                >
                  <HeartIcon className="w-4 h-4" filled={isWishlisted} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/*                             SHOP CATALOG MODAL                             */
/* -------------------------------------------------------------------------- */
interface CatalogModalProps {
  open: boolean;
  selectedCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function CatalogModal({
  open,
  selectedCategory,
  onSelectCategory,
  onClose,
  onAddToCart,
  onQuickView,
}: CatalogModalProps) {
  const filtered = selectedCategory
    ? ALL_PRODUCTS.filter((p) => p.category === selectedCategory)
    : ALL_PRODUCTS;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-5xl max-h-[88vh] bg-[#F5F3EE] flex flex-col shadow-2xl border border-[#4E352B]/15"
          >
            <div className="px-6 py-5 bg-white border-b border-[#4E352B]/15 flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4E352B] uppercase">
                CURATED COLLECTION{" "}
                {selectedCategory ? `— ${selectedCategory}` : ""}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
                aria-label="Close catalog"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="px-6 py-3 bg-white/70 border-b border-[#4E352B]/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => onSelectCategory(null)}
                className={`shrink-0 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase border cursor-pointer ${
                  selectedCategory === null
                    ? "bg-[#4E352B] text-white border-[#4E352B]"
                    : "bg-white text-[#4E352B] border-[#4E352B]/20 hover:border-[#4E352B]"
                }`}
              >
                ALL PIECES
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`shrink-0 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase border cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-[#4E352B] text-white border-[#4E352B]"
                      : "bg-white text-[#4E352B] border-[#4E352B]/20 hover:border-[#4E352B]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {filtered.length === 0 ? (
                <div className="text-center py-16 bg-white border border-[#4E352B]/10">
                  <p className="font-display text-2xl text-[#4E352B] uppercase">
                    NEW PIECES ARRIVING SOON IN {selectedCategory}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(null)}
                    className="mt-4 px-5 py-2.5 bg-[#5A3E33] text-white font-mono-tech text-[11px] tracking-[0.14em] uppercase cursor-pointer"
                  >
                    SHOW ALL PRODUCTS
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filtered.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white border border-[#4E352B]/10 p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div
                          onClick={() => {
                            onClose();
                            onQuickView(product);
                          }}
                          className="aspect-square bg-[#FAF9F7] flex items-center justify-center p-4 cursor-pointer overflow-hidden"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-contain hover:scale-105 transition-transform"
                          />
                        </div>
                        <h3 className="mt-3 font-display text-lg font-semibold text-[#4E352B] uppercase">
                          {product.name}
                        </h3>
                        <div className="flex items-baseline gap-2 font-mono-tech text-xs mt-1">
                          <span className="font-semibold text-[#4E352B]">
                            ${product.price.toFixed(2)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-[#9A8A83] line-through">
                              ${product.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="mt-4 w-full py-2.5 bg-[#5A3E33] text-white font-mono-tech text-[10px] tracking-[0.15em] uppercase hover:bg-[#4E352B] transition-colors cursor-pointer"
                      >
                        ADD TO CART
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/*                               CONTACT MODAL                                */
/* -------------------------------------------------------------------------- */
interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 1600);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-md bg-white p-7 sm:p-8 shadow-2xl border border-[#4E352B]/15"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-1 text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
              aria-label="Close contact dialog"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#7C5445]">
              LET&apos;S TALK
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-[#4E352B] uppercase">
              GET IN TOUCH
            </h3>

            {sent ? (
              <div className="py-10 text-center">
                <p className="font-display text-xl text-[#4E352B] uppercase">
                  MESSAGE RECEIVED
                </p>
                <p className="mt-2 font-mono-tech text-[11px] uppercase text-[#7A6860]">
                  OUR CONCIERGE TEAM WILL REPLY SHORTLY AT INFO@VESORA.COM.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#7A6860] mb-1">
                    YOUR NAME
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="AMELIA BROOKS"
                    className="w-full border border-[#4E352B]/25 px-3 py-2.5 text-xs font-mono-tech text-[#4E352B] focus:outline-none focus:border-[#4E352B]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#7A6860] mb-1">
                    EMAIL ADDRESS
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="YOU@EXAMPLE.COM"
                    className="w-full border border-[#4E352B]/25 px-3 py-2.5 text-xs font-mono-tech text-[#4E352B] focus:outline-none focus:border-[#4E352B]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#7A6860] mb-1">
                    MESSAGE
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="TELL US HOW WE CAN ASSIST YOU..."
                    className="w-full border border-[#4E352B]/25 px-3 py-2.5 text-xs font-mono-tech text-[#4E352B] focus:outline-none focus:border-[#4E352B]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#5A3E33] text-white font-mono-tech text-[11px] tracking-[0.16em] uppercase hover:bg-[#4E352B] transition-colors cursor-pointer"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

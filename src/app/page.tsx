"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StoreSections from "@/components/StoreSections";
import Footer from "@/components/Footer";
import {
  CartDrawer,
  CartItem,
  QuickViewModal,
  CatalogModal,
  ContactModal,
} from "@/components/DrawersAndModals";
import { ALL_PRODUCTS, HeroSlide, Product } from "@/data/store";
import { CloseIcon } from "@/components/Icons";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

export default function HomePage() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`ADDED ${product.name} TO BAG`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      showToast(exists ? "REMOVED FROM WISHLIST" : "SAVED TO WISHLIST");
      return next;
    });
  };

  const handleShopNow = (slide: HeroSlide) => {
    const linked = ALL_PRODUCTS.find((p) => p.id === slide.productId);
    if (linked) {
      setQuickViewProduct(linked);
    } else {
      setCatalogOpen(true);
    }
  };

  const wishlistedProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F5F3EE]">
      {/* Header overlays the top of the Hero */}
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        activeNav="HERO"
      />

      <main className="flex-1">
        <HeroSection
          activeSlideIndex={activeSlideIndex}
          onSelectSlide={setActiveSlideIndex}
          onShopNow={handleShopNow}
        />

        <StoreSections
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
          onOpenShopCatalog={() => setCatalogOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />

      {/* Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onClearCart={() => setCart([])}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CatalogModal
        open={catalogOpen}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onClose={() => setCatalogOpen(false)}
        onAddToCart={handleAddToCart}
        onQuickView={(p) => setQuickViewProduct(p)}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      {/* Wishlist Drawer */}
      <AnimatePresence>
        {wishlistOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
              onClick={() => setWishlistOpen(false)}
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
                  WISHLIST ({wishlistedProducts.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(false)}
                  className="p-1.5 text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
                  aria-label="Close wishlist"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {wishlistedProducts.length === 0 ? (
                  <div className="text-center py-16">
                    <p className="font-display text-xl text-[#4E352B] uppercase">
                      NO SAVED ITEMS YET
                    </p>
                    <p className="mt-2 font-mono-tech text-[11px] uppercase text-[#7A6860]">
                      TAP THE HEART ICON ON ANY PRODUCT TO SAVE IT HERE.
                    </p>
                  </div>
                ) : (
                  wishlistedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-4 bg-white p-4 border border-[#4E352B]/10"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover bg-[#F5F3EE] shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-base font-semibold text-[#4E352B] uppercase truncate">
                            {product.name}
                          </h3>
                          <p className="font-mono-tech text-xs text-[#7A6860]">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className="px-3 py-1.5 bg-[#5A3E33] text-white font-mono-tech text-[10px] uppercase tracking-wider cursor-pointer hover:bg-[#4E352B]"
                          >
                            MOVE TO BAG
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleWishlist(product.id)}
                            className="px-3 py-1.5 border border-[#4E352B]/20 text-[#7A6860] font-mono-tech text-[10px] uppercase cursor-pointer hover:text-[#4E352B]"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Account Quick Modal */}
      <AnimatePresence>
        {accountOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
              onClick={() => setAccountOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="relative z-10 w-full max-w-sm bg-white p-7 shadow-2xl border border-[#4E352B]/15"
            >
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                className="absolute top-4 right-4 p-1 text-[#4E352B] hover:bg-[#F5F3EE] cursor-pointer"
                aria-label="Close account dialog"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
              <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#7C5445]">
                VESORA MEMBER
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#4E352B] uppercase">
                WELCOME BACK
              </h3>
              <p className="mt-3 font-mono-tech text-[11px] leading-relaxed uppercase text-[#7A6860]">
                ENJOY FREE SHIPPING, EARLY ACCESS TO NEW ARRIVALS, AND
                HASSLE-FREE RETURNS ON EVERY ORDER.
              </p>
              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    setCartOpen(true);
                  }}
                  className="w-full py-2.5 bg-[#5A3E33] text-white font-mono-tech text-[11px] tracking-[0.14em] uppercase cursor-pointer hover:bg-[#4E352B]"
                >
                  VIEW MY BAG ({cartCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    setWishlistOpen(true);
                  }}
                  className="w-full py-2.5 border border-[#4E352B]/25 text-[#4E352B] font-mono-tech text-[11px] tracking-[0.14em] uppercase cursor-pointer hover:bg-[#F5F3EE]"
                >
                  VIEW WISHLIST ({wishlistIds.length})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Subtle Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed bottom-6 right-6 z-50 bg-[#4E352B] text-white px-5 py-3 shadow-xl border border-white/15 font-mono-tech text-[11px] tracking-[0.14em] uppercase"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  stockLeft?: number;
  image: string;
  tag?: string;
  description: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  thumb: string;
  productId: string;
}

export interface CategoryItem {
  id: string;
  label: string;
  icon:
    | "bags"
    | "beauty"
    | "shoes"
    | "watches"
    | "decor"
    | "electronics"
    | "jewelry";
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-satchel",
    title: "EVERYDAY LUXURY",
    subtitle:
      "DISCOVER THOUGHTFULLY DESIGNED PIECES THAT BRING EFFORTLESS STYLE TO YOUR EVERYDAY WARDROBE.",
    image: "/images/hero-bag.png",
    thumb: "/images/hero-bag-thumb.jpg",
    productId: "charles-satchel",
  },
  {
    id: "hero-knit-dress",
    title: "EFFORTLESS SILHOUETTES",
    subtitle:
      "REFINED RIBBED KNITWEAR CRAFTED IN SOFT NEUTRAL TONES FOR ALL-DAY ELEGANCE.",
    image: "/images/hero-dress.png",
    thumb: "/images/hero-dress-thumb.jpg",
    productId: "knit-midi-dress",
  },
  {
    id: "hero-teddy",
    title: "WARM COMPANIONS",
    subtitle:
      "PLUSH COLLECTIBLE KEEPSAKES DESIGNED WITH VELVETY TEXTURES AND TIMELESS CHARM.",
    image: "/images/hero-teddy.png",
    thumb: "/images/hero-teddy-thumb.jpg",
    productId: "cozy-teddy-bear",
  },
  {
    id: "hero-outfit",
    title: "MONOCHROME TAILORING",
    subtitle:
      "STRUCTURED OUTERWEAR PAIRED WITH FLUID TAILORED TROUSERS FOR MODERN MINIMALISTS.",
    image: "/images/hero-outfit.png",
    thumb: "/images/hero-outfit-thumb.jpg",
    productId: "monochrome-set",
  },
  {
    id: "hero-sneakers",
    title: "CRAFTED FOOTWEAR",
    subtitle:
      "SUPPLE SUEDE AND FULL-GRAIN LEATHER SNEAKERS ENGINEERED FOR QUIET COMFORT.",
    image: "/images/hero-sneakers.png",
    thumb: "/images/hero-sneakers-thumb.jpg",
    productId: "stone-leather-sneakers",
  },
];

export const LATEST_ARRIVALS: Product[] = [
  {
    id: "luna-quilted-bag",
    name: "LUNA QUILTED BAG",
    category: "LUXURY BAGS",
    price: 76.5,
    originalPrice: 99.0,
    stockLeft: 18,
    image: "/images/arrival-bag.jpg",
    description:
      "Supple cream and warm taupe quilted leather handbag accented with brushed gold buckle clasps and a structured top handle.",
  },
  {
    id: "teak-lounge-chair",
    name: "TEAK LOUNGE CHAIR",
    category: "HOME DECOR",
    price: 55.5,
    stockLeft: 15,
    image: "/images/arrival-chair.jpg",
    description:
      "Hand-finished solid teak folding lounge chair featuring ergonomic slatted contours for sunlit living corners.",
  },
  {
    id: "amber-table-lamp",
    name: "AMBER TABLE LAMP",
    category: "HOME DECOR",
    price: 48.5,
    originalPrice: 60.0,
    stockLeft: 30,
    image: "/images/arrival-lamp.jpg",
    description:
      "Sculptural cognac glass base paired with a warm pleated linen shade that casts an inviting evening glow.",
  },
  {
    id: "onyx-derby-shoes",
    name: "ONYX DERBY SHOES",
    category: "LUXURY SHOES",
    price: 120.0,
    originalPrice: 160.0,
    stockLeft: 5,
    image: "/images/arrival-shoes.jpg",
    description:
      "Hand-burnished full-grain black calfskin derby shoes with sleek stitched welts and cushioned leather footbeds.",
  },
];

export const BEST_SELLERS: Product[] = [
  {
    id: "nova-edge-tote",
    name: "NOVA EDGE TOTE",
    category: "LUXURY BAGS",
    price: 120.5,
    originalPrice: 150.5,
    tag: "BEST SELLERS",
    image: "/images/bestseller-bag.jpg",
    description:
      "Architectural pebbled taupe tote crafted with a polished clasp closure and spacious suede-lined interior.",
  },
  {
    id: "cozy-teddy-bear",
    name: "COZY TEDDY BEAR",
    category: "HOME DECOR",
    price: 76.5,
    originalPrice: 99.0,
    tag: "BEST SELLERS",
    image: "/images/bestseller-teddy.jpg",
    description:
      "Ultra-soft heirloom plush bear finished with a deep espresso satin ribbon, crafted for gifting and cozy spaces.",
  },
  {
    id: "soft-knit-sweater",
    name: "SOFT KNIT SWEATER",
    category: "WOMAN BEAUTY",
    price: 80.5,
    originalPrice: 90.0,
    tag: "BEST SELLERS",
    image: "/images/bestseller-sweater.jpg",
    description:
      "Relaxed oatmeal cable-knit cardigan spun from breathable merino-blend yarns for effortless layering.",
  },
];

export const EXTRA_CATALOG_PRODUCTS: Product[] = [
  {
    id: "charles-satchel",
    name: "VESORA HERITAGE SATCHEL",
    category: "LUXURY BAGS",
    price: 145.0,
    originalPrice: 185.0,
    stockLeft: 12,
    image: "/images/hero-bag-thumb.jpg",
    description:
      "Signature caramel leather and ivory canvas structured satchel with detachable crossbody strap and luggage tag.",
  },
  {
    id: "knit-midi-dress",
    name: "BEIGE KNIT MIDI DRESS",
    category: "WOMAN BEAUTY",
    price: 112.0,
    originalPrice: 140.0,
    stockLeft: 9,
    image: "/images/hero-dress-thumb.jpg",
    description:
      "Flattering ribbed sweater dress tailored with long sleeves and an elongated drape.",
  },
  {
    id: "monochrome-set",
    name: "MONOCHROME TAILORED SET",
    category: "LUXURY BAGS",
    price: 168.0,
    stockLeft: 7,
    image: "/images/hero-outfit-thumb.jpg",
    description:
      "Minimalist cropped wool-blend jacket paired with crisp ivory wide-leg trousers.",
  },
  {
    id: "stone-leather-sneakers",
    name: "STONE LEATHER SNEAKERS",
    category: "LUXURY SHOES",
    price: 135.0,
    originalPrice: 165.0,
    stockLeft: 14,
    image: "/images/hero-sneakers-thumb.jpg",
    description:
      "Low-profile Italian suede and calfskin sneakers designed with tonal stitching and cushioned cupsoles.",
  },
];

export const ALL_PRODUCTS: Product[] = [
  ...LATEST_ARRIVALS,
  ...BEST_SELLERS,
  ...EXTRA_CATALOG_PRODUCTS,
];

export const CATEGORIES: CategoryItem[] = [
  { id: "LUXURY BAGS", label: "LUXURY BAGS", icon: "bags" },
  { id: "WOMAN BEAUTY", label: "WOMAN BEAUTY", icon: "beauty" },
  { id: "LUXURY SHOES", label: "LUXURY SHOES", icon: "shoes" },
  { id: "LUXURY WATCHES", label: "LUXURY WATCHES", icon: "watches" },
  { id: "HOME DECOR", label: "HOME DECOR", icon: "decor" },
  { id: "ELECTRONICS", label: "ELECTRONICS", icon: "electronics" },
  { id: "LUXURY JEWELRY", label: "LUXURY JEWELRY", icon: "jewelry" },
];

export const FEATURES: FeatureItem[] = [
  {
    title: "FREE SHIPPING",
    description:
      "ENJOY FREE SHIPPING ON ELIGIBLE ORDERS WITH NO EXTRA DELIVERY COSTS.",
  },
  {
    title: "EASY RETURNS",
    description:
      "RETURN YOUR PURCHASE EASILY WITH A SIMPLE AND HASSLE-FREE RETURN PROCESS.",
  },
  {
    title: "SECURE PAYMENTS",
    description:
      "SHOP CONFIDENTLY WITH SECURE PAYMENT OPTIONS DESIGNED TO PROTECT.",
  },
  {
    title: "FAST DELIVERY",
    description:
      "GET YOUR FAVORITE PRODUCTS DELIVERED QUICKLY AND SAFELY TO YOUR DOORSTEP.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "amelia",
    quote:
      "I’M GENUINELY IMPRESSED WITH THE QUALITY AND VARIETY OF PRODUCTS HERE. EVERYTHING ARRIVED EXACTLY AS SHOWN, BEAUTIFULLY PACKAGED AND DELIVERED.",
    author: "AMELIA L. BROOKS",
    role: "FASHION STYLIST",
    avatar: "/images/avatar-1.jpg",
  },
  {
    id: "emma",
    quote:
      "I HAD SUCH A GREAT SHOPPING FROM BEGINNING TO END. THE WEBSITE WAS EASY TO NAVIGATE, PRODUCT DETAILS WERE CLEAR, AND CHECKOUT TOOK ONLY A FEW MINUTES.",
    author: "EMMA B. WILSON",
    role: "CREATIVE DIRECTOR",
    avatar: "/images/avatar-2.jpg",
  },
  {
    id: "noah",
    quote:
      "I ORDERED A FEW DIFFERENT TO SEE HOW THE QUALITY WOULD BE, AND I WAS PLEASANTLY SURPRISED. THE CLOTHING FEELS COMFORTABLE, THE SHOES ARE STYLISH.",
    author: "NOAH T. ANDERSON",
    role: "CONTENT CREATOR",
    avatar: "/images/avatar-3.jpg",
  },
];

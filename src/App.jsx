import React, { useMemo, useState } from "react";
import {
  ShoppingBag,
  Leaf,
  ShieldCheck,
  Truck,
  Search,
  Heart,
  X,
  Plus,
  Minus,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const PRODUCTS = [
  {
    id: 1,
    badge: "BESTSELLER",
    name: "Saffron Glow Serum",
    subtitle: "Revitalising & Brightening • 30ml",
    category: "Serums",
    price: 899,
    mrp: 1200,
    rating: "4.9",
    reviews: 248,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
    description:
      "Cold-pressed Kashmiri saffron extract paired with niacinamide and squalane to restore natural luminosity without heaviness.",
    keyIngredients: ["Kashmiri Saffron (Crocus Sativus)", "5% Niacinamide", "Plant Squalane"],
    howToUse: "Press 2–3 drops onto damp skin morning and evening before moisturizer.",
  },
  {
    id: 2,
    badge: "NEW",
    name: "Vetiver Purifying Cleanser",
    subtitle: "Gentle Deep Cleansing • 150ml",
    category: "Cleansers",
    price: 650,
    mrp: 799,
    rating: "4.8",
    reviews: 162,
    image:
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80",
    description:
      "Sulfate-free botanical gel-milk cleanser that lifts SPF and urban impurities while protecting the lipid barrier.",
    keyIngredients: ["Khus / Vetiver Root", "Calendula Hydrosol", "Sodium PCA"],
    howToUse: "Massage on wet skin for 45 seconds, then rinse with lukewarm water.",
  },
  {
    id: 3,
    badge: "LIMITED",
    name: "Kumkumadi Youth Cream",
    subtitle: "Deep Nourishing Moisturizer • 50g",
    category: "Moisturizers",
    price: 1150,
    mrp: 1450,
    rating: "4.9",
    reviews: 314,
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=80",
    description:
      "Whipped barrier cream inspired by classical Kumkumadi tailam, formulated for supple, velvet-soft overnight recovery.",
    keyIngredients: ["Kumkumadi Complex", "Ceramide NP", "Kokum Butter"],
    howToUse: "Warm a pearl-sized amount between fingertips and press gently over face & neck.",
  },
  {
    id: 4,
    badge: null,
    name: "Neem & Niacinamide Serum",
    subtitle: "Clarifying & Pore Refining • 30ml",
    category: "Serums",
    price: 799,
    mrp: 999,
    rating: "4.7",
    reviews: 129,
    image:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=80",
    description:
      "Balances excess sebum, calms congestion, and refines uneven texture for combination and blemish-prone skin.",
    keyIngredients: ["Wild Neem Leaf", "Zinc PCA", "Centella Asiatica"],
    howToUse: "Apply 2 drops on T-zone and areas of concern after toning.",
  },
  {
    id: 5,
    badge: "BESTSELLER",
    name: "Rosehip & Bakuchiol Elixir",
    subtitle: "Firming Night Oil • 30ml",
    category: "Serums",
    price: 1290,
    mrp: 1590,
    rating: "4.9",
    reviews: 194,
    image:
      "https://images.unsplash.com/photo-1608248597361-f455052a63a1?auto=format&fit=crop&w=900&q=80",
    description:
      "Plant-derived retinol alternative blended with Andean rosehip to visibly smooth fine lines with zero irritation.",
    keyIngredients: ["1% Bakuchiol", "Cold-Pressed Rosehip", "Sea Buckthorn"],
    howToUse: "Use as the final step of your PM routine, 3–5 nights a week.",
  },
  {
    id: 6,
    badge: null,
    name: " Sandalwood Dew Mist",
    subtitle: "Hydrating Essence Toner • 100ml",
    category: "Cleansers",
    price: 580,
    mrp: null,
    rating: "4.8",
    reviews: 98,
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
    description:
      "Micro-fine hydrosol mist that preps skin for maximum serum absorption and refreshes throughout the day.",
    keyIngredients: ["Mysore Sandalwood Water", "Betaine", "Aloe Ferox"],
    howToUse: "Mist generously 20cm from face after cleansing and before serums.",
  },
];

const RITUAL_STEPS = [
  {
    step: "01",
    title: "Purify Without Stripping",
    text: "Start with Vetiver Purifying Cleanser to dissolve daily buildup while keeping natural oils intact.",
  },
  {
    step: "02",
    title: "Prep & Infuse",
    text: "Mist Sandalwood Dew Mist so active molecules penetrate evenly across the stratum corneum.",
  },
  {
    step: "03",
    title: "Target & Brighten",
    text: "Layer Saffron Glow Serum (AM) or Bakuchiol Elixir (PM) for tone clarity and resilience.",
  },
  {
    step: "04",
    title: "Seal the Barrier",
    text: "Lock hydration in with Kumkumadi Youth Cream for a calm, lit-from-within finish.",
  },
];

const FAQS = [
  {
    q: "Are Aurelia Botanics formulas safe for sensitive skin?",
    a: "Yes. Every batch is dermatologically tested, fragrance-allergen conscious, and free from synthetic dyes, parabens, and SLS/SLES.",
  },
  {
    q: "How does Pan-India shipping & COD work?",
    a: "Orders above ₹999 qualify for complimentary express shipping across India. Cash on Delivery and UPI checkout are available.",
  },
  {
    q: "Can I return an unopened product?",
    a: "Unopened, sealed items in original packaging are eligible for support review within 7 days of delivery.",
  },
];

const NAV_PAGES = [
  { id: "home", label: "Home" },
  { id: "collection", label: "Collection" },
  { id: "ritual", label: "The Ritual" },
  { id: "heritage", label: "Our Heritage" },
];

const CATEGORIES = ["All", "Serums", "Cleansers", "Moisturizers"];

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [cart, setCart] = useState([{ product: PRODUCTS[0], qty: 1 }]);
  const [wishlist, setWishlist] = useState([1]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSaved, setNewsletterSaved] = useState(false);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0),
    [cart]
  );

  const freeShippingThreshold = 999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === "All"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === "price-asc") return base.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return base.sort((a, b) => b.price - a.price);
    return base;
  }, [activeCategory, sortBy]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const addToCart = (product, openDrawer = true) => {
    setCheckoutDone(false);
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    if (openDrawer) setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const goToPage = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderProductCard = (item) => {
    const wished = wishlist.includes(item.id);
    return (
      <article
        key={item.id}
        className="group flex flex-col justify-between rounded-xl border border-[#c2a56b]/45 bg-[#fcfbf7] p-4 transition hover:border-[#5c705f]"
      >
        <div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-[#efeae0]">
            {item.badge && (
              <span className="absolute top-3 left-3 z-10 rounded bg-[#fcfbf7]/95 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#243329]">
                {item.badge}
              </span>
            )}
            <button
              onClick={() => toggleWishlist(item.id)}
              aria-label="Save to wishlist"
              className="absolute top-3 right-3 z-10 rounded-full bg-[#fcfbf7]/90 p-2 text-[#243329] hover:text-[#5c705f]"
            >
              <Heart className={`h-4 w-4 ${wished ? "fill-[#5c705f] text-[#5c705f]" : ""}`} />
            </button>
            <img
              src={item.image}
              alt={item.name}
              onClick={() => setSelectedProduct(item)}
              className="h-full w-full cursor-pointer object-cover transition duration-500 group-hover:scale-105"
            />
          </div>

          <button
            onClick={() => setSelectedProduct(item)}
            className="mt-4 text-left"
          >
            <h3 className="font-editorial text-xl font-semibold text-[#243329] group-hover:text-[#5c705f]">
              {item.name}
            </h3>
          </button>
          <p className="mt-1 text-xs text-[#243329]/70">{item.subtitle}</p>
          <p className="mt-1 text-[11px] text-[#5c705f]">
            ★ {item.rating} ({item.reviews} reviews)
          </p>
        </div>

        <div className="mt-5">
          <div className="mb-3 flex items-baseline gap-2">
            <span className="text-base font-semibold">
              ₹{item.price.toLocaleString("en-IN")}
            </span>
            {item.mrp && (
              <span className="text-xs text-[#243329]/50 line-through">
                ₹{item.mrp.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => addToCart(item)}
              className="flex-1 rounded-md border border-[#c2a56b] bg-[#f7f4ed] py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-[#5c705f] hover:bg-[#5c705f] hover:text-white"
            >
              Add to Cart
            </button>
            <button
              onClick={() => setSelectedProduct(item)}
              className="rounded-md border border-[#c2a56b]/50 px-3 py-2.5 text-xs text-[#243329]/80 hover:border-[#243329]"
            >
              Details
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#243329]">
      {/* Top Announcement Bar */}
      <div className="bg-[#5c705f] px-4 py-2 text-center text-xs tracking-wide text-[#f7f4ed]">
        Complimentary Shipping across India on orders above ₹999 • Cash on Delivery Available
      </div>

      {/* Sticky Multi-Page Header */}
      <header className="sticky top-0 z-30 border-b border-[#c2a56b]/35 bg-[#fcfbf7]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.18em] md:flex">
            {NAV_PAGES.map((page) => (
              <button
                key={page.id}
                onClick={() => goToPage(page.id)}
                className={`transition ${
                  activePage === page.id
                    ? "font-semibold text-[#5c705f] underline underline-offset-8"
                    : "text-[#243329]/80 hover:text-[#5c705f]"
                }`}
              >
                {page.label}
              </button>
            ))}
          </nav>

          <button onClick={() => goToPage("home")} className="text-center">
            <div className="font-editorial text-2xl font-semibold tracking-[0.14em]">
              AURELIA BOTANICS
            </div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#5c705f]">
              Ayurveda Meets Modern Science
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="rounded-full p-2 text-[#243329]/80 hover:bg-[#efeae0]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              onClick={() => goToPage("collection")}
              aria-label="Wishlist items"
              className="relative rounded-full p-2 text-[#243329]/80 hover:bg-[#efeae0]"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#5c705f]" />
              )}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 rounded-full border border-[#c2a56b] bg-[#fcfbf7] px-4 py-2 text-xs font-medium transition hover:border-[#5c705f] hover:bg-[#5c705f] hover:text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart ({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile Sub-Nav */}
        <div className="flex items-center justify-center gap-5 border-t border-[#c2a56b]/20 px-4 py-2 text-[11px] uppercase tracking-[0.14em] md:hidden">
          {NAV_PAGES.map((page) => (
            <button
              key={page.id}
              onClick={() => goToPage(page.id)}
              className={
                activePage === page.id ? "font-semibold text-[#5c705f]" : "text-[#243329]/75"
              }
            >
              {page.label}
            </button>
          ))}
        </div>
      </header>

      {/* PAGE 1: HOME */}
      {activePage === "home" && (
        <>
          {/* Hero */}
          <section className="mx-auto grid max-w-7xl grid-cols-1 border-b border-[#c2a56b]/30 lg:grid-cols-2">
            <div className="flex flex-col justify-center px-6 py-14 lg:px-12 lg:py-20">
              <p className="text-xs uppercase tracking-[0.2em] text-[#5c705f]">
                The Kashmiri Saffron Collection
              </p>
              <h1 className="font-editorial mt-3 text-4xl leading-tight font-semibold sm:text-5xl lg:text-6xl">
                Pure Botanical Care for{" "}
                <span className="text-[#9e7d3e]">Radiant, Healthy Skin.</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#243329]/80">
                Small-batch formulations crafted with Kashmiri saffron, vetiver, and
                cold-pressed botanical oils. Zero parabens. Zero harsh sulfates.
              </p>

              <div className="mt-6 flex flex-wrap gap-5 text-xs text-[#243329]/85">
                <span className="flex items-center gap-1.5">
                  <Leaf className="h-4 w-4 text-[#5c705f]" /> 100% Vegan
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#5c705f]" /> Dermatologically Tested
                </span>
                <span className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-[#5c705f]" /> Pan-India Delivery
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => goToPage("collection")}
                  className="inline-flex items-center gap-2 rounded-md bg-[#243329] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#f7f4ed] transition hover:bg-[#5c705f]"
                >
                  Shop Collection <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => goToPage("ritual")}
                  className="rounded-md border border-[#c2a56b] bg-[#fcfbf7] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] transition hover:border-[#5c705f]"
                >
                  Explore Ritual
                </button>
              </div>
            </div>

            <div className="min-h-[360px] bg-[#ebe5d8]">
              <img
                src="https://images.unsplash.com/photo-1608248597361-f455052a63a1?auto=format&fit=crop&w=1200&q=80"
                alt="Aurelia Botanics Saffron Glow Serum"
                className="h-full w-full object-cover"
              />
            </div>
          </section>

          {/* Bestsellers Grid */}
          <section className="mx-auto max-w-7xl px-6 py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#5c705f]">Curated Edit</p>
                <h2 className="font-editorial mt-1 text-3xl font-semibold sm:text-4xl">
                  Signature Formulations
                </h2>
              </div>
              <button
                onClick={() => goToPage("collection")}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5c705f] underline underline-offset-4"
              >
                View All 6 Products
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PRODUCTS.slice(0, 4).map(renderProductCard)}
            </div>
          </section>

          {/* Editorial Ritual Banner */}
          <section className="border-y border-[#c2a56b]/35 bg-[#fcfbf7]">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#5c705f]">
                  4-Step Evening Cadence
                </p>
                <h2 className="font-editorial mt-2 text-4xl font-semibold">
                  Clinical Precision Meets Ayurvedic Calm
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#243329]/75">
                  Designed for humid Indian climates—lightweight textures that absorb
                  cleanly without clogging pores.
                </p>
                <button
                  onClick={() => goToPage("ritual")}
                  className="mt-6 rounded-md bg-[#5c705f] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#243329]"
                >
                  Read Full Ritual Guide
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {RITUAL_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-[#c2a56b]/40 bg-[#f7f4ed] p-5"
                  >
                    <span className="font-editorial text-2xl font-semibold text-[#9e7d3e]">
                      {s.step}
                    </span>
                    <h3 className="font-editorial mt-1 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#243329]/75">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="mx-auto max-w-4xl px-6 py-16">
            <h2 className="font-editorial text-center text-3xl font-semibold sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-[#c2a56b]/45 bg-[#fcfbf7] px-5 py-4"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between text-left text-sm font-semibold"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-[#243329]/75">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* PAGE 2: COLLECTION */}
      {activePage === "collection" && (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#c2a56b]/30 pb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#5c705f]">Storefront</p>
              <h1 className="font-editorial mt-1 text-4xl font-semibold sm:text-5xl">
                The Complete Collection
              </h1>
              <p className="mt-1 text-sm text-[#243329]/70">
                Showing {filteredProducts.length} formulations
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full border px-4 py-1.5 text-xs transition ${
                      active
                        ? "border-[#5c705f] bg-[#5c705f] text-white"
                        : "border-[#c2a56b]/60 bg-[#fcfbf7] text-[#243329] hover:border-[#5c705f]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="ml-2 rounded-full border border-[#c2a56b]/60 bg-[#fcfbf7] px-4 py-1.5 text-xs"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map(renderProductCard)}
          </div>
        </section>
      )}

      {/* PAGE 3: THE RITUAL */}
      {activePage === "ritual" && (
        <section className="mx-auto max-w-6xl px-6 py-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5c705f]">Regimen Guide</p>
            <h1 className="font-editorial mt-2 text-4xl font-semibold sm:text-5xl">
              The Daily Botanical Ritual
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#243329]/80">
              Consistency outperforms complexity. Follow this 4-step sequence morning and night
              for measurable barrier clarity.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {RITUAL_STEPS.map((step, i) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[#c2a56b]/45 bg-[#fcfbf7] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-3xl font-semibold text-[#9e7d3e]">
                    Step {step.step}
                  </span>
                  <Sparkles className="h-5 w-5 text-[#5c705f]" />
                </div>
                <h2 className="font-editorial mt-3 text-2xl font-semibold">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#243329]/80">{step.text}</p>
                <button
                  onClick={() => addToCart(PRODUCTS[i % PRODUCTS.length])}
                  className="mt-5 rounded-md border border-[#c2a56b] bg-[#f7f4ed] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#5c705f] hover:text-white"
                >
                  Add Recommended Step — ₹{PRODUCTS[i % PRODUCTS.length].price}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PAGE 4: OUR HERITAGE */}
      {activePage === "heritage" && (
        <section className="mx-auto max-w-5xl px-6 py-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#5c705f]">Brand Story</p>
          <h1 className="font-editorial mt-2 text-4xl font-semibold sm:text-5xl">
            Rooted in Indian Botanical Craft
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#243329]/80">
            Aurelia Botanics bridges traditional Ayurvedic pharmacopoeia with modern stability
            testing. We source traceable botanicals directly from cooperative growers and
            manufacture in small, fresh batches.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-[#c2a56b]/45 bg-[#fcfbf7] p-6">
              <div className="font-editorial text-4xl font-semibold text-[#5c705f]">0%</div>
              <div className="mt-1 text-xs uppercase tracking-wider">
                Parabens, Silicones & Sulfates
              </div>
            </div>
            <div className="rounded-xl border border-[#c2a56b]/45 bg-[#fcfbf7] p-6">
              <div className="font-editorial text-4xl font-semibold text-[#5c705f]">100%</div>
              <div className="mt-1 text-xs uppercase tracking-wider">
                Vegan & Cruelty-Free Batches
              </div>
            </div>
            <div className="rounded-xl border border-[#c2a56b]/45 bg-[#fcfbf7] p-6">
              <div className="font-editorial text-4xl font-semibold text-[#5c705f]">28+</div>
              <div className="mt-1 text-xs uppercase tracking-wider">
                Indian States Reached via Express
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="border-t border-[#c2a56b]/40 bg-[#243329] text-[#f7f4ed]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 md:grid-cols-4">
          <div>
            <div className="font-editorial text-2xl font-semibold tracking-[0.14em]">
              AURELIA BOTANICS
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#f7f4ed]/75">
              Modern D2C botanical skincare crafted for clarity, barrier health, and everyday
              confidence.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-semibold uppercase tracking-[0.16em] text-[#c2a56b]">
              Pages
            </div>
            {NAV_PAGES.map((p) => (
              <button
                key={p.id}
                onClick={() => goToPage(p.id)}
                className="block text-[#f7f4ed]/80 hover:text-white"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 text-xs text-[#f7f4ed]/80">
            <div className="font-semibold uppercase tracking-[0.16em] text-[#c2a56b]">
              Concierge
            </div>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> Hyderabad & Mumbai Studio
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5" /> +91 90000 00000
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5" /> care@aureliabotanics.in
            </p>
          </div>

          <div>
            <div className="font-semibold uppercase tracking-[0.16em] text-[#c2a56b]">
              Private Dispatch
            </div>
            <p className="mt-2 text-xs text-[#f7f4ed]/75">
              Early access to seasonal saffron harvests and ritual notes.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail.trim()) {
                  setNewsletterSaved(true);
                  setNewsletterEmail("");
                }
              }}
              className="mt-3 flex gap-2"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-[#c2a56b]/50 bg-[#fcfbf7] px-3 py-2 text-xs text-[#243329]"
              />
              <button
                type="submit"
                className="rounded-md bg-[#c2a56b] px-4 py-2 text-xs font-semibold text-[#243329]"
              >
                Join
              </button>
            </form>
            {newsletterSaved && (
              <p className="mt-2 text-xs text-[#c2a56b]">Subscribed to dispatch.</p>
            )}
          </div>
        </div>
      </footer>

      {/* PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#c2a56b] bg-[#fcfbf7] md:grid-cols-2">
            <button
              onClick={() => setSelectedProduct(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 rounded-full bg-[#f7f4ed] p-2"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-[#ebe5d8]">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#5c705f]">
                  {selectedProduct.category}
                </p>
                <h2 className="font-editorial mt-1 text-3xl font-semibold">
                  {selectedProduct.name}
                </h2>
                <p className="text-xs text-[#243329]/70">{selectedProduct.subtitle}</p>
                <div className="mt-3 text-xl font-semibold">
                  ₹{selectedProduct.price.toLocaleString("en-IN")}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#243329]/80">
                  {selectedProduct.description}
                </p>

                <div className="mt-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#5c705f]">
                    Key Actives
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#243329]/80">
                    {selectedProduct.keyIngredients.map((ing) => (
                      <li key={ing}>• {ing}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 rounded-lg bg-[#f7f4ed] p-3 text-xs text-[#243329]/80">
                  <span className="font-semibold">How to Use:</span>{" "}
                  {selectedProduct.howToUse}
                </div>
              </div>

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="mt-6 w-full rounded-md bg-[#5c705f] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#243329]"
              >
                Add to Cart — ₹{selectedProduct.price.toLocaleString("en-IN")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SEARCH MODAL */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20">
          <div className="w-full max-w-xl rounded-2xl border border-[#c2a56b] bg-[#fcfbf7] p-5">
            <div className="flex items-center gap-3 border-b border-[#c2a56b]/40 pb-3">
              <Search className="h-4 w-4 text-[#5c705f]" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search saffron, cleanser, moisturizer..."
                className="w-full bg-transparent text-sm outline-none"
              />
              <button onClick={() => setSearchOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-[#c2a56b]/20">
              {searchResults.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-[#243329]/65">{p.subtitle}</div>
                  </div>
                  <button
                    onClick={() => {
                      addToCart(p);
                      setSearchOpen(false);
                    }}
                    className="rounded border border-[#c2a56b] px-3 py-1 text-xs hover:bg-[#5c705f] hover:text-white"
                  >
                    ₹{p.price} • Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SLIDE-OVER CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45">
          <div className="flex h-full w-full max-w-md flex-col bg-[#fcfbf7] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#c2a56b]/40 px-6 py-4">
              <h2 className="font-editorial text-2xl font-semibold">
                Your Bag ({cartCount})
              </h2>
              <button onClick={() => setCartOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="border-b border-[#c2a56b]/30 bg-[#f7f4ed] px-6 py-2.5 text-xs text-[#5c705f]">
              {remainingForFreeShipping === 0
                ? "✓ Unlocked complimentary Pan-India express shipping."
                : `Add ₹${remainingForFreeShipping} more for complimentary shipping.`}
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#243329]/65">
                  Your shopping bag is empty.
                </p>
              ) : (
                cart.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex gap-3 rounded-xl border border-[#c2a56b]/30 bg-[#f7f4ed] p-3"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{product.name}</div>
                      <div className="text-xs text-[#243329]/70">
                        ₹{product.price.toLocaleString("en-IN")} each
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => updateQty(product.id, -1)}
                          className="rounded border border-[#c2a56b] p-1"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-semibold">{qty}</span>
                        <button
                          onClick={() => updateQty(product.id, 1)}
                          className="rounded border border-[#c2a56b] p-1"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {checkoutDone && (
                <div className="flex items-center gap-2 rounded-xl border border-[#5c705f] bg-[#5c705f]/10 p-4 text-xs text-[#243329]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5c705f]" />
                  <span>Demo order placed! Ready to wire Razorpay / Shiprocket next.</span>
                </div>
              )}
            </div>

            <div className="border-t border-[#c2a56b]/40 bg-[#f7f4ed] p-6">
              <div className="flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span className="text-base font-semibold">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              <button
                disabled={cart.length === 0}
                onClick={() => setCheckoutDone(true)}
                className="mt-4 w-full rounded-md bg-[#243329] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f7f4ed] transition hover:bg-[#5c705f] disabled:opacity-40"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
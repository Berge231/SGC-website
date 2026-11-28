"use client";

import CartDialog from "@/components/CartDialog";
import OrderCheckout from "@/components/OrderCheckout";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import FloatingActions from "@/components/FloatingActions";
import styles from "./FoodMenu.module.css";
import { FOOD_AND_DRINKS_CATEGORIES, MenuItem } from "@/data/foodDrinksData";
import {
  Search,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  Cake,
  Utensils,
  MessageCircle,
  Check,
} from "lucide-react";

const headerImages = ["food_drinks.jpg", "p1.png", "p2.png", "p3.png", "p4.png"];

interface CartItem extends MenuItem {
  quantity: number;
  cartKey: string;
  portion?: string;
  unitPrice: number;
}

export default function FoodMenu({ items: FOOD_AND_DRINKS_ITEMS, initialCategory = "all" }: {
  items: MenuItem[];
  initialCategory?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedPortions, setSelectedPortions] = useState<Record<number, string>>({});
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [slideshowPaused, setSlideshowPaused] = useState(false);

  // Filter items based on category and search query
  const filteredItems = useMemo(() => {
    return FOOD_AND_DRINKS_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.desc && item.desc.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, FOOD_AND_DRINKS_ITEMS]);

  // Cart operations
  const addToCart = (item: MenuItem) => {
    const portion = item.portions?.find((option) => option.label === selectedPortions[item.id]);
    if (item.portions && !portion) return;
    const unitPrice = portion?.price ?? Number(String(item.price).replace(/[^\d.]/g, ""));
    const cartKey = `${item.id}:${portion?.label ?? "standard"}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, cartKey, portion: portion?.label, unitPrice, quantity: 1 }];
    });

    setToastMessage(`Added "${item.name}${portion ? ` (${portion.label})` : ""}" to cart`);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const updateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartKey === cartKey) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const totalAmount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  }, [cart]);


  return (
    <main className="min-h-screen flex flex-col bg-[#080d1a] text-slate-100 selection:bg-[#3460f0] selection:text-white">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero Header Banner */}
      <section className="relative pt-12 pb-16 bg-gradient-to-b from-[#0c1326] via-[#080d1a] to-[#080d1a] border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {headerImages.map((image, index) => (
            <div
              key={image}
              className={styles.slide}
              style={{
                backgroundImage: `url('/food-and-drinks-menu/Images/${image}')`,
                animationDelay: `${index * 5 - 1}s`,
                animationPlayState: slideshowPaused ? "paused" : "running",
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080d1a]/90 via-[#080d1a]/75 to-[#080d1a]/60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb & Switcher Tags */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-white font-medium">Food &amp; Bakery</span>
              <span>/</span>
              <span className="text-[#3460f0] font-bold">Food &amp; Drinks Menu</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#0c1326] border border-white/10">
              <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3460f0] text-white text-xs font-bold shadow-md shadow-[#3460f0]/30">
                <Utensils className="w-3.5 h-3.5 text-[#ffb703]" />
                <span>Food &amp; Drinks Menu</span>
              </span>
              <Link
                href="/sgc-bakery"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 text-xs font-medium transition-all"
              >
                <Cake className="w-3.5 h-3.5 text-[#ffb703]" />
                <span>Switch to Bakery Menu →</span>
              </Link>
              <Link
                href="/food-and-drinks-menu/outside-catering"
                className="rounded-xl px-4 py-2 text-xs font-bold text-[#ffb703] hover:bg-white/5"
              >
                Outside Catering →
              </Link>
            </div>
          </div>

          {/* Headline */}
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#3460f0]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703]">
                SPIDERMAN GAME CENTER • MASAKA, KIGALI
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white tracking-tight leading-tight">
              Food &amp; Drinks <span className="italic font-light text-[#3460f0]">Digital Menu</span>
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Explore over 60+ dishes, wood-fired pizzas, sizzlers, charcoal brochettes,
              fresh cold-pressed juices, and our signature eucalyptus house coolers.
              Add dishes to your cart and order directly via WhatsApp or phone.
            </p>
            <button
              type="button"
              onClick={() => setSlideshowPaused((paused) => !paused)}
              className="motion-reduce:hidden rounded-md bg-[#080d1a]/80 px-3 py-1.5 text-xs font-medium text-white hover:bg-[#080d1a]"
            >
              {slideshowPaused ? "Play background slideshow" : "Pause background slideshow"}
            </button>
          </div>

          {/* Search Bar & Cart Trigger Pill */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes (e.g. Chicken Special, Pizza, Mojito, Burger)..."
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#0c1326] border border-white/10 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#3460f0] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-[#3460f0] hover:bg-[#284ecc] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#3460f0]/30 shrink-0"
            >
              <ShoppingCart className="w-4 h-4 text-[#ffb703]" />
              <span>View Cart</span>
              <span className="w-6 h-6 rounded-full bg-white text-slate-950 text-xs font-extrabold flex items-center justify-center">
                {totalItemsCount}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Category Chips Bar */}
      <div className="sticky top-20 z-30 bg-[#080d1a]/95 backdrop-blur-xl border-b border-white/10 py-3 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FOOD_AND_DRINKS_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? "bg-[#3460f0] text-white shadow-md shadow-[#3460f0]/30"
                      : "bg-[#0c1326] text-slate-400 hover:text-white hover:bg-white/5 border border-white/5"
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <section id="menu-items" className="scroll-mt-40 py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
              {FOOD_AND_DRINKS_CATEGORIES.find((c) => c.key === selectedCategory)?.label || "Menu"}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {filteredItems.length} items
              {searchQuery && ` matching "${searchQuery}"`}
            </p>
          </div>

          <a
            href="https://wa.me/250787157798?text=Hello%20Spiderman%20Game%20Center!%20I%20would%20like%20to%20order%20food."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Direct WhatsApp Helpline</span>
          </a>
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-3xl mx-auto">
              🔍
            </div>
            <h3 className="font-serif text-lg font-bold text-white">No dishes found</h3>
            <p className="text-xs text-slate-400">
              Try searching for another keyword or reset the category filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`item-${item.id}`}
                className="group scroll-mt-40 rounded-2xl overflow-hidden bg-[#0c1326] border border-white/10 hover:border-[#3460f0]/50 transition-all duration-300 hover:translate-y-[-4px] flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
                  {item.img ? (
                    <Image width={600} height={400} src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback if image path fails
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1326] via-transparent to-black/20" />

                  {item.badge && (
                    <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#e63946] text-white shadow-md">
                      {item.badge}
                    </span>
                  )}

                  <span className="absolute bottom-2 right-3 text-[10px] font-semibold text-slate-300 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-base font-bold text-white tracking-tight leading-snug group-hover:text-blue-200 transition-colors">
                      {item.name}
                    </h3>
                    {item.desc && (
                      <p className="text-xs text-slate-400 font-light mt-1.5 line-clamp-2 leading-relaxed">
                        {item.desc}
                      </p>
                    )}
                  </div>

                  {item.portions && (
                    <div>
                      <label htmlFor={`portion-${item.id}`} className="block mb-1.5 text-xs text-slate-300">
                        Choose portion
                      </label>
                      <select
                        id={`portion-${item.id}`}
                        value={selectedPortions[item.id] ?? ""}
                        onChange={(event) => setSelectedPortions((prev) => ({ ...prev, [item.id]: event.target.value }))}
                        className="w-full rounded-xl bg-[#080d1a] border border-white/15 px-3 py-2.5 text-xs text-white"
                      >
                        <option value="" disabled>Select a portion</option>
                        {item.portions.map((portion) => (
                          <option key={portion.label} value={portion.label}>
                            {portion.label} — {portion.price.toLocaleString()} RWF
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                        Price
                      </span>
                      <span className="font-serif text-sm sm:text-base font-bold text-[#ffb703] tracking-wide">
                        {item.portions?.length
                          ? `${item.portions.map(({ price }) => price.toLocaleString("en-US")).join("/")} RWF`
                          : typeof item.price === "number"
                            ? `${item.price.toLocaleString("en-US")} RWF`
                            : item.price}
                      </span>
                    </div>

                    <button
                      disabled={Boolean(item.portions && !selectedPortions[item.id])}
                      onClick={() => addToCart(item)}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3460f0] hover:bg-[#284ecc] text-white text-xs font-semibold shadow-md shadow-[#3460f0]/30 transition-transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Cart Drawer */}
      {isCartOpen && (
        <CartDialog onClose={() => setIsCartOpen(false)} title="Your order cart">
          <div className="relative w-full max-w-md bg-[#0c1326] border-l border-white/15 h-full flex flex-col justify-between shadow-2xl">
            {/* Cart Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#3460f0]/20 flex items-center justify-center text-[#3460f0]">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Your Order</h3>
                  <p className="text-xs text-slate-400">
                    {totalItemsCount} {totalItemsCount === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>
              <button
                aria-label="Close cart"
                onClick={() => setIsCartOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {cart.length === 0 ? (
                <div className="py-20 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl mx-auto text-slate-500">
                    🛒
                  </div>
                  <h4 className="font-serif text-base font-bold text-white">Your cart is empty</h4>
                  <p className="text-xs text-slate-400">
                    Browse our dishes and tap &quot;Add&quot; to build your order.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.cartKey}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {item.name}{item.portion ? ` (${item.portion})` : ""}
                      </h4>
                      <p className="text-xs text-[#ffb703] font-medium font-serif">
                        {item.unitPrice.toLocaleString()} RWF
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 bg-black/40 rounded-xl px-2 py-1 border border-white/10">
                        <button
                          aria-label={`Decrease quantity of ${item.name}`} onClick={() => updateQuantity(item.cartKey, -1)}
                          className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-white px-1">
                          {item.quantity}
                        </span>
                        <button
                          aria-label={`Increase quantity of ${item.name}`} onClick={() => updateQuantity(item.cartKey, 1)}
                          className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        className="text-slate-400 hover:text-[#e63946] p-1.5 transition-colors"
                        aria-label="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#080d1a] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Estimated Total
                  </span>
                  <span className="font-serif text-xl font-extrabold text-[#ffb703]">
                    {totalAmount.toLocaleString()} RWF
                  </span>
                </div>

                <div className="space-y-2">
                  <OrderCheckout items={cart} />

                  <button
                    onClick={clearCart}
                    className="w-full py-2 text-[11px] text-slate-400 hover:text-slate-200 uppercase tracking-wider"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </div>
        </CartDialog>
      )}

      {/* Quick Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#3460f0] text-white text-xs font-semibold shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <Check className="w-4 h-4 text-[#ffb703]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Footer onOpenBooking={() => setBookingModalOpen(true)} />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
      <FloatingActions />
    </main>
  );
}

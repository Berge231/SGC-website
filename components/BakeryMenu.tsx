"use client";

import CartDialog from "@/components/CartDialog";
import OrderCheckout from "@/components/OrderCheckout";
import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import FloatingActions from "@/components/FloatingActions";
import { BAKERY_CATEGORIES, type BakeryItem } from "@/data/bakeryData";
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

interface CartItem extends BakeryItem {
  quantity: number;
}

export default function BakeryMenu({ items }: { items: BakeryItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter items
  const filteredItems = useMemo(() => {
    const menuItems = [
      ...items.filter((item) => item.category === "wedding"),
      ...items.filter((item) => item.category === "other-parties"),
    ];
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.desc && item.desc.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subcategory.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, items]);

  // Cart operations
  const addToCart = (item: BakeryItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });

    setToastMessage(`Added "${item.name}" to cart`);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const totalAmount = useMemo(() => {
    return cart.reduce((sum, item) => {
      let num = 0;
      if (typeof item.price === "number") {
        num = item.price;
      } else {
        const matches = item.price.match(/[\d,]+/);
        if (matches) {
          num = parseInt(matches[0].replace(/,/g, ""), 10) || 0;
        }
      }
      return sum + num * item.quantity;
    }, 0);
  }, [cart]);


  return (
    <main className="min-h-screen flex flex-col bg-[#080d1a] text-slate-100 selection:bg-[#3460f0] selection:text-white">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Hero Header Banner */}
      <section className="relative pt-12 pb-16 bg-gradient-to-b from-[#0c1326] via-[#080d1a] to-[#080d1a] border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[url('/sgc-bakery/Images/bakery.jpg')] bg-cover bg-center">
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
              <span className="text-[#ffb703] font-bold">SGC Bakery Menu</span>
            </div>

            {/* Prominent Two Tags Switcher */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#0c1326] border border-white/10">
              <Link
                href="/food-and-drinks-menu"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 text-xs font-medium transition-all"
              >
                <Utensils className="w-3.5 h-3.5 text-[#3460f0]" />
                <span>← Food &amp; Drinks Menu</span>
              </Link>
              <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ffb703] text-slate-950 text-xs font-bold shadow-md shadow-amber-500/20">
                <Cake className="w-3.5 h-3.5 text-slate-950" />
                <span>Bakery Menu</span>
              </span>
            </div>
          </div>

          {/* Headline */}
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#ffb703]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703]">
                SGC BAKERY • SPIDERMAN GAME CENTER
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white tracking-tight leading-tight">
              Freshly Baked Happiness <span className="italic font-light text-[#ffb703]">Every Day</span>
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Celebrate in Masaka with wedding cake packages and cakes for other parties.
              Choose your size and style, then order by phone or WhatsApp for your special occasion.
            </p>
          </div>

          {/* Search Bar & Cart Trigger Pill */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wedding cakes, party cakes, sizes..."
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#0c1326] border border-white/10 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#ffb703] transition-colors"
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
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-[#ffb703] hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 shrink-0"
            >
              <ShoppingCart className="w-4 h-4 text-slate-950" />
              <span>Bakery Cart</span>
              <span className="w-6 h-6 rounded-full bg-slate-950 text-white text-xs font-extrabold flex items-center justify-center">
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
            {BAKERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? "bg-[#ffb703] text-slate-950 shadow-md shadow-amber-500/20 font-bold"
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

      {/* Celebration cake collection */}
      <section aria-labelledby="celebration-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 w-full">
        <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden border border-amber-200/20 bg-[#151827]">
          <div className="relative min-h-[340px] sm:min-h-[440px] bg-[#e4ded4]">
            <Image src="/sgc-bakery/Images/3-tier.png" alt="Three-tier white wedding cake decorated with peach roses and pearls" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
            <span className="absolute bottom-5 left-5 rounded-full bg-[#080d1a]/85 px-4 py-2 text-xs text-amber-100 backdrop-blur">Crafted for your celebration</span>
          </div>
          <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center items-start">
            <p className="text-[11px] uppercase tracking-[0.22em] text-amber-300 font-semibold">Weddings &amp; other parties</p>
            <h2 id="celebration-heading" className="font-serif text-3xl sm:text-4xl text-white mt-4 leading-tight">A beautiful cake.<br /><span className="italic text-amber-200">An unforgettable moment.</span></h2>
            <p className="text-sm text-slate-300 leading-relaxed mt-5">From a small celebration to a seven-tier wedding centerpiece, find the cake that fits your occasion. Explore package extras and choose your size below.</p>
            <div className="grid grid-cols-2 gap-5 w-full border-y border-white/10 py-5 my-6">
              <div><p className="text-xs text-slate-400">Wedding packages</p><p className="font-serif text-xl text-amber-200 mt-1">From 200,000 RWF</p><p className="text-xs text-slate-400 mt-1">2 to 7 tiers</p></div>
              <div><p className="text-xs text-slate-400">Other parties cakes</p><p className="font-serif text-xl text-amber-200 mt-1">From 15,000 RWF</p><p className="text-xs text-slate-400 mt-1">Single &amp; tiered sizes</p></div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => { setSelectedCategory("wedding"); setSearchQuery(""); }} className="rounded-full bg-amber-300 hover:bg-amber-200 text-slate-950 px-5 py-3 text-xs font-bold">View Wedding Cakes</button>
              <button onClick={() => { setSelectedCategory("other-parties"); setSearchQuery(""); }} className="rounded-full border border-white/25 hover:bg-white/10 text-white px-5 py-3 text-xs font-semibold">View Other Parties Cakes</button>
            </div>
            <p className="text-xs text-slate-400 mt-5 leading-relaxed">Photos show design inspiration. Confirm your event date, flavors, decoration and package details with our team on WhatsApp.</p>
          </div>
        </div>
      </section>

      {/* Bakery Grid */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
              {BAKERY_CATEGORIES.find((c) => c.key === selectedCategory)?.label || "Bakery Selection"}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {filteredItems.length} fresh items
              {searchQuery && ` matching "${searchQuery}"`}
            </p>
          </div>

          <a
            href="https://wa.me/250787157798?text=Hello%20SGC%20Bakery!%20I%20would%20like%20to%20order%20a%20wedding%20or%20party%20cake."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-xs font-semibold text-amber-400 hover:text-amber-300"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Bakery Order WhatsApp</span>
          </a>
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-3xl mx-auto">
              🍞
            </div>
            <h3 className="font-serif text-lg font-bold text-white">No bakery items found</h3>
            <p className="text-xs text-slate-400">
              Try searching for another keyword or select &quot;All Bakery&quot;.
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`item-${item.id}`}
                className="group scroll-mt-40 rounded-2xl overflow-hidden bg-[#0c1326] border border-white/10 hover:border-[#ffb703]/50 transition-all duration-300 hover:translate-y-[-4px] flex flex-col justify-between"
              >
                {/* Full cake photographs; illustrated everyday bakery items. */}
                <div className={`relative w-full overflow-hidden border-b border-white/5 ${item.photo ? "aspect-[4/5] bg-[#e4ded4]" : "h-44 bg-slate-900/80 flex items-center justify-center p-6"}`}>
                  {item.photo && item.img ? (
                    <Image src={item.img} alt={item.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-4xl">
                      {item.img ? <Image src={item.img} alt={item.name} width={56} height={56} className="object-contain" /> : <span>{item.icon || "🍞"}</span>}
                    </div>
                  )}

                  {item.badge && (
                    <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#ffb703] text-slate-950 shadow-md">
                      {item.badge}
                    </span>
                  )}

                  <span className="absolute bottom-2 right-3 text-[10px] font-semibold text-slate-100 bg-black/65 backdrop-blur-md px-2 py-0.5 rounded">
                    {item.subcategory}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-base font-bold text-white tracking-tight leading-snug group-hover:text-amber-200 transition-colors">
                      {item.name}
                    </h3>
                    {item.desc && (
                      <p className="text-xs text-slate-400 font-light mt-1.5 line-clamp-2 leading-relaxed">
                        {item.desc}
                      </p>
                    )}
                  </div>

                  {item.inclusions && (
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-amber-200 font-semibold mb-2">Included in your package</p>
                      <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-slate-300">
                        {item.inclusions.map((extra) => <li key={extra.name} className="flex justify-between gap-2 border-b border-white/5 pb-1"><span>{extra.name}</span><span className="text-white font-semibold">× {extra.quantity}</span></li>)}
                      </ul>
                    </div>
                  )}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                        Price
                      </span>
                      <span className="font-serif text-sm sm:text-base font-bold text-[#ffb703] tracking-wide">
                        {typeof item.price === "number"
                          ? `${item.price.toLocaleString()} RWF`
                          : item.price}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(item)}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ffb703] hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-md shadow-amber-500/20 transition-transform active:scale-95"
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
                <div className="w-10 h-10 rounded-xl bg-[#ffb703]/20 flex items-center justify-center text-[#ffb703]">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Bakery Order</h3>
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
                    🍞
                  </div>
                  <h4 className="font-serif text-base font-bold text-white">Your cart is empty</h4>
                  <p className="text-xs text-slate-400">
                    Add wedding cakes or cakes for other parties to your order.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#ffb703] font-medium font-serif">
                        {typeof item.price === "number"
                          ? `${item.price.toLocaleString()} RWF`
                          : item.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 bg-black/40 rounded-xl px-2 py-1 border border-white/10">
                        <button
                          aria-label={`Decrease quantity of ${item.name}`} onClick={() => updateQuantity(item.id, -1)}
                          className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-white px-1">
                          {item.quantity}
                        </span>
                        <button
                          aria-label={`Increase quantity of ${item.name}`} onClick={() => updateQuantity(item.id, 1)}
                          className="w-5 h-5 flex items-center justify-center text-slate-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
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
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#ffb703] text-slate-950 text-xs font-bold shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <Check className="w-4 h-4 text-slate-950" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Footer onOpenBooking={() => setBookingModalOpen(true)} />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
      <FloatingActions />
    </main>
  );
}

import { useStore } from "@/context/StoreContext";
import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function Navbar() {
  const { cartCount, wishlistCount, setCartOpen, setWishlistOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [searchOpen]);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Women", to: "/women" },
    { label: "Men", to: "/men" },
    { label: "New Arrivals", to: "/new-arrivals" },
    { label: "Sale", to: "/sale" },
    { label: "About", to: "/about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-sm shadow-xs border-b border-border"
          : "bg-background"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          className="md:hidden p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <Link
          to="/"
          className="font-serif text-2xl tracking-[0.2em] font-semibold text-foreground hover:text-foreground/80 transition-colors"
          data-ocid="nav.link"
        >
          ARUMI
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-sans text-xs tracking-[0.15em] uppercase gold-underline transition-colors ${
                link.label === "Sale"
                  ? "text-gold"
                  : "text-foreground/70 hover:text-foreground"
              }`}
              data-ocid="nav.link"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-1 text-foreground/70 hover:text-foreground transition-colors"
            aria-label="Search"
            data-ocid="nav.button"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            onClick={() => {
              setWishlistOpen(true);
              setMobileOpen(false);
            }}
            className="relative p-1 text-foreground/70 hover:text-foreground transition-colors"
            aria-label="Wishlist"
            data-ocid="nav.button"
          >
            <Heart size={18} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-foreground text-background text-[9px] w-4 h-4 flex items-center justify-center font-sans">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setCartOpen(true);
              setMobileOpen(false);
            }}
            className="relative p-1 text-foreground/70 hover:text-foreground transition-colors"
            aria-label="Cart"
            data-ocid="nav.button"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-foreground text-background text-[9px] w-4 h-4 flex items-center justify-center font-sans">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-border overflow-hidden"
          >
            <div className="max-w-[1400px] mx-auto px-6 py-3">
              <input
                ref={searchRef}
                placeholder="Search products..."
                className="w-full bg-transparent border-b border-border pb-2 font-sans text-sm outline-none text-foreground placeholder:text-muted-foreground"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                }}
                data-ocid="nav.search_input"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-border bg-background"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`font-sans text-xs tracking-[0.15em] uppercase ${
                    link.label === "Sale" ? "text-gold" : "text-foreground"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

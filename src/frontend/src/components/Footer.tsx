import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "arumi.fashion";

  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="border-b border-background/10 py-12">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h3 className="font-serif text-3xl mb-2 text-background">
            Join the Circle
          </h3>
          <p className="font-sans text-xs tracking-widest uppercase text-background/60 mb-6">
            Exclusive access to new arrivals, private sales &amp; editorial
            content
          </p>
          <form
            className="flex max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-transparent border border-background/30 px-4 py-3 font-sans text-sm text-background placeholder:text-background/40 outline-none focus:border-gold transition-colors"
              data-ocid="newsletter.input"
            />
            <button
              type="submit"
              className="bg-gold text-foreground px-6 py-3 font-sans text-xs tracking-widest uppercase hover:bg-gold/90 transition-colors"
              data-ocid="newsletter.submit_button"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <h4 className="font-serif text-xl mb-4 text-background">ARUMI</h4>
          <p className="font-sans text-xs leading-relaxed text-background/50">
            Born from elegance. Built for you. World-class fashion for every
            chapter of life.
          </p>
          <div className="flex gap-4 mt-5">
            <Link
              to="/"
              aria-label="Instagram"
              className="text-background/50 hover:text-gold transition-colors"
            >
              <Instagram size={16} />
            </Link>
            <Link
              to="/"
              aria-label="Facebook"
              className="text-background/50 hover:text-gold transition-colors"
            >
              <Facebook size={16} />
            </Link>
            <Link
              to="/"
              aria-label="Twitter"
              className="text-background/50 hover:text-gold transition-colors"
            >
              <Twitter size={16} />
            </Link>
          </div>
        </div>
        <div>
          <h5 className="font-sans text-[10px] tracking-widest uppercase text-background/40 mb-4">
            Shop
          </h5>
          <ul className="space-y-3">
            {(
              [
                ["Women", "/women"],
                ["Men", "/men"],
                ["New Arrivals", "/new-arrivals"],
                ["Sale", "/sale"],
              ] as [string, string][]
            ).map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="font-sans text-xs text-background/60 hover:text-gold transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="font-sans text-[10px] tracking-widest uppercase text-background/40 mb-4">
            Company
          </h5>
          <ul className="space-y-3">
            {(
              [
                ["About Us", "/about"],
                ["Careers", "/about"],
                ["Press", "/about"],
                ["Sustainability", "/about"],
              ] as [string, string][]
            ).map(([label, to]) => (
              <li key={label}>
                <Link
                  to={to}
                  className="font-sans text-xs text-background/60 hover:text-gold transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="font-sans text-[10px] tracking-widest uppercase text-background/40 mb-4">
            Support
          </h5>
          <ul className="space-y-3">
            {[
              "Size Guide",
              "Returns & Exchanges",
              "Shipping Info",
              "Contact Us",
            ].map((item) => (
              <li key={item}>
                <Link
                  to="/about"
                  className="font-sans text-xs text-background/60 hover:text-gold transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10 py-6">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-sans text-[10px] tracking-widest uppercase text-background/30">
            &copy; {year} ARUMI. All rights reserved.
          </p>
          <p className="font-sans text-[10px] text-background/30">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

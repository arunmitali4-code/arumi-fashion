import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Emma Sinclair",
    location: "London, UK",
    rating: 5,
    text: "Arumi has completely transformed my wardrobe. Every piece feels like it was made just for me. The quality is unmatched.",
  },
  {
    name: "Julien Moreau",
    location: "Paris, France",
    rating: 5,
    text: "I've been wearing Arumi for two seasons now and the pieces only get better with age. Truly worth every penny.",
  },
  {
    name: "Priya Sharma",
    location: "New York, USA",
    rating: 5,
    text: "Finally a brand that delivers on its promise. Luxurious, sophisticated, and incredibly well-crafted. My go-to for all occasions.",
  },
];

const collections = [
  {
    label: "Women",
    to: "/women",
    img: "/assets/generated/collection-women.dim_800x500.jpg",
  },
  {
    label: "Men",
    to: "/men",
    img: "/assets/generated/collection-men.dim_800x500.jpg",
  },
  {
    label: "New Arrivals",
    to: "/new-arrivals",
    img: "/assets/generated/hero-woman.dim_1400x800.jpg",
  },
  {
    label: "Best Sellers",
    to: "/sale",
    img: "/assets/generated/hero-man.dim_700x900.jpg",
  },
];

const genderBanners = [
  {
    label: "Women's Edit",
    sub: "Refined femininity for every occasion",
    to: "/women",
    img: "/assets/generated/collection-women.dim_800x500.jpg",
  },
  {
    label: "Men's Edit",
    sub: "Sharp, timeless, effortlessly elegant",
    to: "/men",
    img: "/assets/generated/collection-men.dim_800x500.jpg",
  },
];

export function HomePage() {
  const featured = [
    ...products.filter((p) => p.tags.includes("new")),
    ...products.filter((p) => p.tags.includes("bestseller")),
  ].slice(0, 4);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/hero-woman.dim_1400x800.jpg"
          alt="Arumi Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/30" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 text-center text-background px-6"
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase mb-4 text-background/80">
            New Season — Spring / Summer 2026
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-6">
            Dress with Purpose.
            <br />
            <em>Live with Grace.</em>
          </h1>
          <p className="font-sans text-sm tracking-widest uppercase text-background/80 mb-10">
            World-class fashion for every chapter of life
          </p>
          <Link
            to="/women"
            className="inline-flex items-center gap-3 bg-background text-foreground px-10 py-4 font-sans text-xs tracking-widest uppercase hover:bg-gold hover:text-foreground transition-colors"
            data-ocid="hero.primary_button"
          >
            Explore Collections <ArrowRight size={14} />
          </Link>
        </motion.div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-background/60">
          <div className="w-px h-10 bg-background/30 animate-pulse" />
          <span className="font-sans text-[9px] tracking-widest uppercase">
            Scroll
          </span>
        </div>
      </section>

      {/* Sale Banner */}
      <div className="bg-foreground text-background py-4 text-center">
        <p className="font-sans text-xs tracking-[0.25em] uppercase">
          Up to 40% Off — Use Code:{" "}
          <span className="text-gold font-semibold">ARUMI20</span> — Free
          Shipping on Orders Over $200
        </p>
      </div>

      {/* Collections */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
            Explore
          </p>
          <h2 className="font-serif text-4xl">Our Collections</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {collections.map((col, i) => (
            <motion.div
              key={col.to}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={col.to}
                className="group relative block overflow-hidden aspect-[3/4] bg-beige"
                data-ocid={`collections.item.${i + 1}`}
              >
                <img
                  src={col.img}
                  alt={col.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/40 transition-colors" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-serif text-xl text-background">
                    {col.label}
                  </h3>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-background/70 mt-1 flex items-center gap-1">
                    Shop Now <ArrowRight size={11} />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-beige">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
                Just In
              </p>
              <h2 className="font-serif text-4xl">New Arrivals</h2>
            </div>
            <Link
              to="/new-arrivals"
              className="font-sans text-xs tracking-widest uppercase gold-underline hidden md:flex items-center gap-1"
              data-ocid="newarrivals.link"
            >
              View All <ArrowRight size={12} />
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Gender banners */}
      <section className="grid md:grid-cols-2">
        {genderBanners.map((item, i) => (
          <Link
            key={item.to}
            to={item.to}
            className="group relative block overflow-hidden aspect-video"
            data-ocid={`gender.item.${i + 1}`}
          >
            <img
              src={item.img}
              alt={item.label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/50 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-background">
              <h3 className="font-serif text-3xl md:text-4xl">{item.label}</h3>
              <p className="font-sans text-xs text-background/70 mt-2 tracking-widest uppercase">
                {item.sub}
              </p>
              <span className="mt-5 border border-background/60 px-8 py-3 font-sans text-[10px] tracking-widest uppercase group-hover:bg-background group-hover:text-foreground transition-colors">
                Shop Now
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* About Strip */}
      <section className="py-20 bg-foreground text-background text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto px-6"
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-background/40 mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-3xl md:text-4xl italic text-background leading-relaxed">
            &ldquo;Born from elegance. Built for you.&rdquo;
          </h2>
          <p className="font-sans text-sm leading-relaxed text-background/60 mt-6">
            Arumi brings world-class fashion to every wardrobe &mdash; crafted
            from the world&apos;s finest fabrics, designed to move with you
            through every chapter of life.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 mt-8 font-sans text-xs tracking-widest uppercase text-gold hover:text-gold/80 transition-colors"
            data-ocid="about.link"
          >
            Discover Our Story <ArrowRight size={12} />
          </Link>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl">What Our Clients Say</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border border-border p-8"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <div className="flex gap-0.5 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    className={
                      star <= t.rating
                        ? "text-gold fill-gold"
                        : "text-muted-foreground"
                    }
                  />
                ))}
              </div>
              <p className="font-serif text-lg italic leading-relaxed text-foreground/80 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-widest">
                  {t.name}
                </p>
                <p className="font-sans text-[10px] text-muted-foreground mt-0.5">
                  {t.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

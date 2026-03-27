import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import type { Category, Tag } from "@/data/products";
import { motion } from "motion/react";

interface CollectionPageProps {
  category?: Category;
  tag?: Tag;
  title: string;
  subtitle: string;
  heroImage?: string;
}

export function CollectionPage({
  category,
  tag,
  title,
  subtitle,
  heroImage,
}: CollectionPageProps) {
  const filtered = products.filter((p) => {
    if (category) return p.category === category;
    if (tag) return p.tags.includes(tag);
    return true;
  });

  return (
    <main className="pt-16">
      <section className="relative h-64 md:h-80 flex items-center overflow-hidden bg-beige">
        {heroImage && (
          <img
            src={heroImage}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-foreground/40" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-[1400px] mx-auto px-6"
        >
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-background/60 mb-2">
            ARUMI
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-background">
            {title}
          </h1>
          <p className="font-sans text-xs tracking-widest uppercase text-background/70 mt-2">
            {subtitle}
          </p>
        </motion.div>
      </section>
      <section className="max-w-[1400px] mx-auto px-6 py-14">
        <div className="flex items-center justify-between mb-8">
          <p className="font-sans text-xs text-muted-foreground">
            {filtered.length} pieces
          </p>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-20" data-ocid="collection.empty_state">
            <p className="font-serif text-2xl text-muted-foreground">
              No products found
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

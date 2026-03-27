import { useStore } from "@/context/StoreContext";
import type { Product } from "@/data/products";
import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, setSelectedProduct } =
    useStore();
  const [selectedSize, setSelectedSize] = useState("M");
  const wished = isInWishlist(product.id);

  const badge = product.tags.includes("new")
    ? { label: "New", cls: "bg-foreground text-background" }
    : product.tags.includes("sale")
      ? { label: "Sale", cls: "bg-gold text-foreground" }
      : product.tags.includes("bestseller")
        ? { label: "Best Seller", cls: "bg-foreground/80 text-background" }
        : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group"
      data-ocid={`products.item.${index + 1}`}
    >
      <button
        type="button"
        className="relative overflow-hidden w-full cursor-pointer product-img-wrap bg-beige aspect-[3/4] block"
        onClick={() => setSelectedProduct(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {badge && (
          <span
            className={`absolute top-3 left-3 font-sans text-[10px] tracking-widest uppercase px-2 py-1 ${badge.cls}`}
          >
            {badge.label}
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 transition-colors ${
            wished
              ? "text-foreground"
              : "text-foreground/40 hover:text-foreground"
          }`}
          aria-label="Add to wishlist"
          data-ocid={`products.toggle.${index + 1}`}
        >
          <Heart size={16} fill={wished ? "currentColor" : "none"} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-background/95 translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-3">
          <div className="flex gap-1 mb-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(s);
                }}
                className={`flex-1 py-1 font-sans text-[10px] border transition-colors ${
                  selectedSize === s
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:border-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, selectedSize);
            }}
            className="w-full bg-foreground text-background py-2 font-sans text-[10px] tracking-widest uppercase hover:bg-foreground/80 transition-colors"
            data-ocid={`products.primary_button.${index + 1}`}
          >
            Add to Cart
          </button>
        </div>
      </button>
      <button
        type="button"
        className="pt-3 w-full text-left"
        onClick={() => setSelectedProduct(product)}
      >
        <p className="font-sans text-[9px] tracking-widest text-muted-foreground uppercase mb-1">
          {product.brand}
        </p>
        <h3 className="font-serif text-base leading-tight text-foreground">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-sans text-sm text-foreground">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="font-sans text-xs text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </button>
    </motion.div>
  );
}

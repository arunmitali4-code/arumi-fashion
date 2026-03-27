import { useStore } from "@/context/StoreContext";
import { Heart, Minus, Plus, Star, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const staticReviews = [
  {
    name: "Sophia L.",
    rating: 5,
    date: "March 2026",
    text: "Absolutely divine quality. The fabric feels incredible against the skin, and the cut is perfection. Worth every penny.",
  },
  {
    name: "Isabelle R.",
    rating: 5,
    date: "February 2026",
    text: "I've ordered from many luxury brands and Arumi stands out. The attention to detail is remarkable. Will be ordering again.",
  },
  {
    name: "Marcus H.",
    rating: 4,
    date: "January 2026",
    text: "Exceptional craftsmanship. Sizing runs slightly slim so I'd recommend going up one size, but otherwise flawless.",
  },
];

export function ProductModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const wished = selectedProduct ? isInWishlist(selectedProduct.id) : false;

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    for (let i = 0; i < quantity; i++) addToCart(selectedProduct, selectedSize);
    setSelectedProduct(null);
  };

  return (
    <AnimatePresence>
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
          data-ocid="product.modal"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="bg-background max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[3/4] md:aspect-auto bg-beige">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="font-sans text-[10px] tracking-widest uppercase text-muted-foreground mb-1">
                      {selectedProduct.brand}
                    </p>
                    <h2 className="font-serif text-2xl">
                      {selectedProduct.name}
                    </h2>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-sans text-lg">
                        ${selectedProduct.price}
                      </span>
                      {selectedProduct.originalPrice && (
                        <span className="font-sans text-sm text-muted-foreground line-through">
                          ${selectedProduct.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                    data-ocid="product.close_button"
                  >
                    <X size={20} />
                  </button>
                </div>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground mb-6">
                  {selectedProduct.description}
                </p>
                <div className="mb-5">
                  <p className="font-sans text-[10px] tracking-widest uppercase mb-2">
                    Size
                  </p>
                  <div className="flex gap-2">
                    {selectedProduct.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        className={`w-10 h-10 font-sans text-xs border transition-colors ${
                          selectedSize === s
                            ? "bg-foreground text-background border-foreground"
                            : "border-border hover:border-foreground"
                        }`}
                        data-ocid="product.select"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-6">
                  <p className="font-sans text-[10px] tracking-widest uppercase mb-2">
                    Quantity
                  </p>
                  <div className="flex items-center border border-border w-fit">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-2 hover:bg-muted transition-colors"
                      data-ocid="product.button"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center font-sans text-sm">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-2 hover:bg-muted transition-colors"
                      data-ocid="product.button"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-2 mb-8">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full bg-foreground text-background py-4 font-sans text-xs tracking-widest uppercase hover:bg-foreground/80 transition-colors"
                    data-ocid="product.primary_button"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleWishlist(selectedProduct);
                    }}
                    className={`w-full py-4 font-sans text-xs tracking-widest uppercase border transition-colors flex items-center justify-center gap-2 ${
                      wished
                        ? "border-foreground bg-foreground text-background"
                        : "border-border hover:border-foreground"
                    }`}
                    data-ocid="product.secondary_button"
                  >
                    <Heart size={14} fill={wished ? "currentColor" : "none"} />
                    {wished ? "Wishlisted" : "Add to Wishlist"}
                  </button>
                </div>
                <div className="border-t border-border pt-6">
                  <h3 className="font-serif text-lg mb-4">Customer Reviews</h3>
                  <div className="space-y-4">
                    {staticReviews.map((r) => (
                      <div
                        key={r.name}
                        className="pb-4 border-b border-border last:border-0"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-sans text-xs font-semibold">
                            {r.name}
                          </span>
                          <span className="font-sans text-[10px] text-muted-foreground">
                            {r.date}
                          </span>
                        </div>
                        <div className="flex gap-0.5 mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={11}
                              className={
                                star <= r.rating
                                  ? "text-gold fill-gold"
                                  : "text-muted-foreground"
                              }
                            />
                          ))}
                        </div>
                        <p className="font-sans text-xs leading-relaxed text-muted-foreground">
                          {r.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

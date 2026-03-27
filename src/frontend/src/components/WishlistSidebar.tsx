import { useStore } from "@/context/StoreContext";
import { Heart, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export function WishlistSidebar() {
  const {
    wishlistOpen,
    setWishlistOpen,
    wishlistItems,
    toggleWishlist,
    addToCart,
  } = useStore();

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-foreground"
            onClick={() => setWishlistOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-background flex flex-col shadow-luxury"
            data-ocid="wishlist.panel"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="font-serif text-xl">Wishlist</h2>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                data-ocid="wishlist.close_button"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {wishlistItems.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-40 text-center"
                  data-ocid="wishlist.empty_state"
                >
                  <Heart size={32} className="text-muted-foreground mb-3" />
                  <p className="font-serif text-xl text-muted-foreground">
                    Your wishlist is empty
                  </p>
                  <p className="font-sans text-xs text-muted-foreground mt-2">
                    Save pieces you love
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {wishlistItems.map((product, i) => (
                    <div
                      key={product.id}
                      className="flex gap-4 pb-4 border-b border-border"
                      data-ocid={`wishlist.item.${i + 1}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-24 object-cover bg-beige"
                      />
                      <div className="flex-1">
                        <p className="font-sans text-[10px] tracking-widest uppercase text-muted-foreground">
                          ARUMI
                        </p>
                        <p className="font-serif text-sm mt-0.5">
                          {product.name}
                        </p>
                        <p className="font-sans text-sm mt-1">
                          ${product.price}
                        </p>
                        <div className="flex gap-2 mt-3">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product, "M");
                              toggleWishlist(product);
                            }}
                            className="flex-1 bg-foreground text-background py-2 font-sans text-[10px] tracking-widest uppercase hover:bg-foreground/80 transition-colors"
                            data-ocid={`wishlist.primary_button.${i + 1}`}
                          >
                            Move to Cart
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product)}
                            className="p-2 border border-border hover:border-foreground transition-colors"
                            data-ocid={`wishlist.delete_button.${i + 1}`}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

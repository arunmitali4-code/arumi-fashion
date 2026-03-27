import { useStore } from "@/context/StoreContext";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export function CartSidebar() {
  const {
    cartOpen,
    setCartOpen,
    cartItems,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartTotal,
    discountAmount,
    discountApplied,
    applyDiscount,
  } = useStore();
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState("");

  const handleApply = () => {
    const ok = applyDiscount(codeInput);
    if (ok) {
      toast.success("Discount applied! 20% off your order.");
      setCodeError("");
    } else setCodeError("Invalid code. Try ARUMI20");
  };

  const handleCheckout = () => {
    toast.success("Order placed! Thank you for shopping with Arumi.", {
      description: "You'll receive a confirmation email shortly.",
    });
    setCartOpen(false);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-foreground"
            onClick={() => setCartOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-background flex flex-col shadow-luxury"
            data-ocid="cart.panel"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="font-serif text-xl">Shopping Bag</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                data-ocid="cart.close_button"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItems.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-40 text-center"
                  data-ocid="cart.empty_state"
                >
                  <p className="font-serif text-xl text-muted-foreground">
                    Your bag is empty
                  </p>
                  <p className="font-sans text-xs text-muted-foreground mt-2">
                    Discover our latest collections
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item, i) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex gap-4"
                      data-ocid={`cart.item.${i + 1}`}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-24 object-cover bg-beige"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div>
                            <p className="font-sans text-[10px] tracking-widest uppercase text-muted-foreground">
                              ARUMI
                            </p>
                            <p className="font-serif text-sm">
                              {item.product.name}
                            </p>
                            <p className="font-sans text-[10px] text-muted-foreground mt-0.5">
                              Size: {item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.product.id, item.size)
                            }
                            className="text-muted-foreground hover:text-foreground transition-colors"
                            data-ocid={`cart.delete_button.${i + 1}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-border">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.size,
                                  item.quantity - 1,
                                )
                              }
                              className="px-2 py-1 hover:bg-muted transition-colors"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="w-8 text-center font-sans text-xs">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.size,
                                  item.quantity + 1,
                                )
                              }
                              className="px-2 py-1 hover:bg-muted transition-colors"
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                          <span className="font-sans text-sm">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="border-t border-border px-6 py-6">
                {!discountApplied && (
                  <div className="mb-4">
                    <div className="flex gap-2">
                      <input
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        placeholder="Discount code (try ARUMI20)"
                        className="flex-1 border border-border px-3 py-2 font-sans text-xs outline-none focus:border-foreground transition-colors"
                        data-ocid="cart.input"
                      />
                      <button
                        type="button"
                        onClick={handleApply}
                        className="px-4 py-2 border border-foreground font-sans text-[10px] tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors"
                        data-ocid="cart.secondary_button"
                      >
                        Apply
                      </button>
                    </div>
                    {codeError && (
                      <p
                        className="font-sans text-[10px] text-destructive mt-1"
                        data-ocid="cart.error_state"
                      >
                        {codeError}
                      </p>
                    )}
                  </div>
                )}
                <div className="space-y-2 mb-4 font-sans text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${cartSubtotal.toFixed(2)}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-gold">
                      <span>Discount (20%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-semibold pt-2 border-t border-border">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full bg-foreground text-background py-4 font-sans text-xs tracking-widest uppercase hover:bg-foreground/80 transition-colors"
                  data-ocid="cart.primary_button"
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

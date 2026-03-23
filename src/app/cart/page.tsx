"use client";

import Link from "next/link";
import { useCart } from "../../components/CartProvider";

export default function CartPage() {
  const { items, subtotal, removeFromCart, updateQuantity, clearCart } = useCart();

  return (
    <main className="min-h-screen bg-[#040404] px-3 pt-16 pb-20 text-white md:px-8 md:pt-20 md:pb-28">
      <div className="container">
        <div className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XXIII
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            CART
          </p>
        </div>

        <section className="border border-white/10 bg-black/30 p-6 md:p-8">
          <h1 className="text-xl tracking-[0.08em] text-white/90 uppercase">
            Your Bag
          </h1>
          {items.length === 0 ? (
            <>
              <p className="mt-3 text-sm text-white/60">
                Your bag is currently empty. Add pieces from the latest collection.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-block text-sm tracking-[0.12em] text-white/85 underline underline-offset-4 uppercase hover:text-white"
              >
                Continue Shopping
              </Link>
            </>
          ) : (
            <div className="mt-6">
              <div className="space-y-4">
                {items.map(({ product, quantity }) => (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between gap-4 border border-white/10 p-4 md:flex-row md:items-center"
                  >
                    <div>
                      <p className="text-sm tracking-[0.08em] text-white/90 uppercase">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs text-white/60">{product.category}</p>
                      <p className="mt-1 text-sm text-white/80">${product.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        className="h-8 w-8 border border-white/30 text-white"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm">{quantity}</span>
                      <button
                        className="h-8 w-8 border border-white/30 text-white"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        className="ml-3 text-xs tracking-[0.12em] text-white/65 uppercase underline underline-offset-4"
                        onClick={() => removeFromCart(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm tracking-[0.12em] text-white/70 uppercase">Subtotal</p>
                  <p className="text-lg text-white">${subtotal.toFixed(2)}</p>
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    className="h-11 border border-white/30 px-5 text-xs tracking-[0.12em] uppercase hover:bg-white hover:text-black transition"
                    onClick={clearCart}
                  >
                    Clear cart
                  </button>
                  <Link
                    href="/shop"
                    className="h-11 border border-white/30 px-5 text-xs tracking-[0.12em] uppercase flex items-center hover:bg-white hover:text-black transition"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}


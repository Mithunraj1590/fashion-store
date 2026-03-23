"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getProductById } from "../../../data/products";
import { useCart } from "../../../components/CartProvider";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = getProductById(params.id);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <main className="min-h-screen bg-[#040404] px-3 pt-16 pb-20 text-white md:px-8 md:pt-20 md:pb-28">
        <div className="container">
          <p className="text-sm text-white/70">Product not found.</p>
          <Link href="/shop" className="mt-4 inline-block underline underline-offset-4">
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#040404] px-3 pt-16 pb-20 text-white md:px-8 md:pt-20 md:pb-28">
      <div className="container">
        <div className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XXIV
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            PRODUCT
          </p>
        </div>

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <div
            className="h-[420px] border border-white/10 bg-linear-to-br from-neutral-900 via-neutral-800 to-neutral-950 md:h-[560px]"
            style={{
              backgroundImage: product.image
                ? `url("${encodeURI(product.image)}")`
                : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />

          <div className="flex flex-col justify-center">
            <p className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
              {product.category}
            </p>
            <h1 className="font-secondary mt-4 text-[52px] leading-[0.9] text-white md:text-[82px]">
              {product.name}
            </h1>
            <p className="mt-4 text-lg text-white/85">${product.price}</p>
            <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-white/60">
              {product.description}
            </p>

            <button
              onClick={() => addToCart(product, 1)}
              className="cursor-pointer mt-8 h-12 w-full max-w-[260px] border border-white/30 text-sm tracking-[0.14em] text-white uppercase transition hover:bg-white hover:text-black"
            >
              Add to cart
            </button>

            <Link
              href="/cart"
              className="mt-4 inline-block text-sm tracking-[0.14em] text-white/70 uppercase underline underline-offset-4"
            >
              Go to cart
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}


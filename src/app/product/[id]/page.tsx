"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getProductById, products } from "../../../data/products";
import { useCart } from "../../../components/CartProvider";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = getProductById(params.id);
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [quantity, setQuantity] = useState<number>(1);
  const [addedToast, setAddedToast] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"details" | "composition" | "fit" | "shipping">("details");

  if (!product) {
    return (
      <main className="min-h-screen bg-[#040404] px-3 pt-16 pb-20 text-white md:px-8 md:pt-20 md:pb-28">
        <div className="container">
          <p className="text-sm text-white/70">Product not found.</p>
          <Link href="/shop" className="mt-4 inline-block text-sm uppercase underline underline-offset-4">
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const activeImage = selectedImage || gallery[0];
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
    }, 2400);
  };

  return (
    <main className="min-h-screen bg-[#040404] px-3 pt-12 pb-24 text-white md:px-8 md:pt-16 md:pb-32">
      <div className="container max-w-7xl">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs tracking-widest uppercase text-white/50">
          <Link href="/" className="transition hover:text-white">Home</Link>
          <span>/</span>
          <Link href="/shop" className="transition hover:text-white">Shop</Link>
          <span>/</span>
          <span className="text-white/40">{product.category}</span>
          <span>/</span>
          <span className="text-white/85 truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Product Main Section */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Gallery Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Featured Image */}
            <div className="relative h-[480px] w-full overflow-hidden border border-white/10 bg-[#0a0a0a] sm:h-[580px] md:h-[660px]">
              <div
                className="parallax-media absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 hover:grayscale-0 hover:scale-105"
                style={{
                  backgroundImage: `url("${encodeURI(activeImage)}")`,
                }}
              />
              <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/75 backdrop-blur">
                Limited Edition
              </div>
            </div>

            {/* Thumbnail Carousel / Grid */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`relative h-24 w-20 shrink-0 cursor-pointer overflow-hidden border transition ${
                      activeImage === imgUrl ? "border-white" : "border-white/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center grayscale"
                      style={{ backgroundImage: `url("${encodeURI(imgUrl)}")` }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Purchase Info (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="border-b border-white/15 pb-6">
              <p className="text-[11px] tracking-[0.26em] text-white/60 uppercase">
                {product.category} — Atelier Archive
              </p>
              <h1 className="font-secondary mt-2 text-[46px] leading-[0.95] text-white md:text-[68px]">
                {product.name}
              </h1>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-2xl font-light tracking-wide text-white">${product.price}</p>
                <span className="text-xs uppercase tracking-wider text-emerald-400/90 font-mono">
                  ● In Stock (Paris Atelier)
                </span>
              </div>
              <p className="mt-2 text-[11px] tracking-wider text-white/40">
                Tax included. Complimentary express carbon-neutral shipping worldwide.
              </p>
            </div>

            {/* Product Narrative */}
            <p className="mt-6 text-sm leading-[1.7] text-white/65">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mt-8">
              <div className="flex items-center justify-between text-xs tracking-wider uppercase">
                <span className="text-white/80">Select Size</span>
                <Link href="/shipping" className="text-white/45 underline underline-offset-4 hover:text-white transition">
                  Size Guide
                </Link>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {["XS", "S", "M", "L", "XL"].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`cursor-pointer h-11 border text-xs tracking-[0.12em] font-medium transition ${
                      selectedSize === sz
                        ? "border-white bg-white text-black font-semibold"
                        : "border-white/20 text-white/70 hover:border-white/60 hover:text-white"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart Controls */}
            <div className="mt-8 flex items-center gap-4">
              {/* Quantity Counter */}
              <div className="flex h-13 w-32 items-center justify-between border border-white/20 px-3 text-sm">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="cursor-pointer text-lg text-white/60 hover:text-white"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="font-mono text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="cursor-pointer text-lg text-white/60 hover:text-white"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add to Cart CTA */}
              <button
                onClick={handleAddToCart}
                className={`cursor-pointer h-13 flex-1 border text-xs font-semibold tracking-[0.16em] uppercase transition duration-300 ${
                  addedToast
                    ? "border-emerald-500 bg-emerald-500 text-black font-bold"
                    : "border-white bg-white text-black hover:bg-white/90"
                }`}
              >
                {addedToast ? "Added to Cart ✓" : `Add to Cart — $${product.price * quantity}`}
              </button>
            </div>

            {/* Direct Cart Navigation */}
            <div className="mt-4 flex items-center justify-between text-xs tracking-widest uppercase">
              <Link
                href="/cart"
                className="text-white/65 underline underline-offset-4 transition hover:text-white"
              >
                View Shopping Bag ({quantity} selected)
              </Link>
              <Link
                href="/shop"
                className="text-white/45 hover:text-white transition"
              >
                ← Continue Shopping
              </Link>
            </div>

            {/* Service Highlights Box */}
            <div className="mt-10 grid grid-cols-3 gap-3 border-y border-white/10 py-6 text-center">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/85">
                  Complimentary
                </p>
                <p className="mt-1 text-[10px] text-white/45">Global Express</p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/85">
                  14-Day
                </p>
                <p className="mt-1 text-[10px] text-white/45">Free Returns</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/85">
                  Archival
                </p>
                <p className="mt-1 text-[10px] text-white/45">Certified Quality</p>
              </div>
            </div>

            {/* Tabbed Specifications */}
            <div className="mt-8">
              <div className="flex border-b border-white/15 text-xs tracking-wider uppercase">
                <button
                  onClick={() => setActiveTab("details")}
                  className={`cursor-pointer pb-3 pr-4 font-medium transition ${
                    activeTab === "details" ? "border-b-2 border-white text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  Details
                </button>
                <button
                  onClick={() => setActiveTab("composition")}
                  className={`cursor-pointer pb-3 px-4 font-medium transition ${
                    activeTab === "composition" ? "border-b-2 border-white text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  Material
                </button>
                <button
                  onClick={() => setActiveTab("fit")}
                  className={`cursor-pointer pb-3 px-4 font-medium transition ${
                    activeTab === "fit" ? "border-b-2 border-white text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  Fit & Sizing
                </button>
                <button
                  onClick={() => setActiveTab("shipping")}
                  className={`cursor-pointer pb-3 pl-4 font-medium transition ${
                    activeTab === "shipping" ? "border-b-2 border-white text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  Shipping
                </button>
              </div>

              <div className="pt-5 text-xs leading-relaxed text-white/65">
                {activeTab === "details" && (
                  <ul className="space-y-2">
                    {product.details?.map((det, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-white/40">•</span>
                        <span>{det}</span>
                      </li>
                    )) || <li>Precision tailored with architectural seams.</li>}
                  </ul>
                )}

                {activeTab === "composition" && (
                  <div className="space-y-3">
                    <p>
                      <strong className="text-white/90">Fabric:</strong> {product.composition || "100% Luxury Fine Wool"}
                    </p>
                    <p>
                      <strong className="text-white/90">Care:</strong> {product.care || "Specialist dry clean only."}
                    </p>
                  </div>
                )}

                {activeTab === "fit" && (
                  <div className="space-y-2">
                    <p>{product.fit || "Relaxed tailoring. True to size."}</p>
                    <p className="text-white/45">Model is 178cm / 5&apos;10&quot; wearing size M.</p>
                  </div>
                )}

                {activeTab === "shipping" && (
                  <div className="space-y-2">
                    <p>Orders placed before 2 PM CET dispatch same day from Paris Atelier.</p>
                    <Link href="/shipping" className="inline-block text-white underline underline-offset-4 hover:text-white/80">
                      Read full Shipping & Returns Policy →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Designer Quote Pullout */}
        {product.designerNote && (
          <section className="mt-24 border border-white/10 bg-black/40 p-8 text-center md:p-14">
            <p className="text-[11px] tracking-[0.28em] text-white/50 uppercase">
              Creative Director&apos;s Note
            </p>
            <blockquote className="font-secondary mx-auto mt-4 max-w-3xl text-2xl leading-snug text-white/90 md:text-3xl">
              &ldquo;{product.designerNote}&rdquo;
            </blockquote>
            <p className="mt-4 text-xs tracking-widest text-white/40 uppercase">
              — Martin Schleifen, Atelier Paris
            </p>
          </section>
        )}

        {/* Curated Pairings / Complete The Look */}
        <section className="mt-24">
          <div className="mb-10 flex items-center justify-between border-b border-white/20 pb-4">
            <h2 className="text-xl font-light tracking-[0.08em] text-white uppercase md:text-2xl">
              Complete the Look
            </h2>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-[0.14em] text-white/60 underline underline-offset-4 hover:text-white transition"
            >
              View Full Archive
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel) => (
              <article key={rel.id} className="group border border-white/10 bg-black/30 p-4 transition duration-300 hover:border-white/30">
                <Link
                  href={`/product/${rel.id}`}
                  className="block h-[320px] overflow-hidden bg-[#0a0a0a]"
                >
                  <div
                    className="h-full w-full bg-cover bg-center grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    style={{
                      backgroundImage: `url("${encodeURI(rel.image)}")`,
                    }}
                  />
                </Link>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.2em] text-white/50 uppercase">
                      {rel.category}
                    </p>
                    <h3 className="mt-1 text-sm font-medium tracking-wide text-white uppercase">
                      {rel.name}
                    </h3>
                  </div>
                  <span className="text-sm font-mono text-white/80">${rel.price}</span>
                </div>
                <Link
                  href={`/product/${rel.id}`}
                  className="mt-3 block text-xs tracking-[0.14em] text-white/70 uppercase underline underline-offset-4 hover:text-white"
                >
                  View Piece →
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useCart } from "../CartProvider";

export function Header() {
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  const navItems = [
    { label: "Shop", href: "/shop" },
    { label: "Lookbook", href: "/lookbook" },
    { label: "About", href: "/about" },
  ];
  const [openPanel, setOpenPanel] = useState<"search" | "account" | "cart" | null>(
    null,
  );
  const searchAreaRef = useRef<HTMLDivElement>(null);
  const { items, itemCount, subtotal } = useCart();
  const safeItems = isMounted ? items : [];
  const safeItemCount = isMounted ? itemCount : 0;
  const safeSubtotal = isMounted ? subtotal : 0;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!openPanel) return;
      if (
        searchAreaRef.current &&
        !searchAreaRef.current.contains(event.target as Node)
      ) {
        setOpenPanel(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [openPanel]);

  useLayoutEffect(() => {
    if (!isMounted || !searchAreaRef.current) return;

    let rafId = 0;
    const ctx = gsap.context(() => {
      // Wait one paint so hydration + mount-driven rerender settle first.
      rafId = requestAnimationFrame(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.03,
        });

        tl.fromTo(
          ".header-nav-item",
          { opacity: 0, y: -18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.07,
            immediateRender: false,
          },
        )
          .fromTo(
            ".header-logo",
            { opacity: 0, y: -16, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              immediateRender: false,
            },
            "-=0.34",
          )
          .fromTo(
            ".header-icon-btn",
            { opacity: 0, y: -14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.06,
              immediateRender: false,
            },
            "-=0.32",
          );
      });
    }, searchAreaRef);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [isMounted]);

  return (
    <header
      ref={searchAreaRef}
      className="fixed inset-x-0 top-0 z-50 w-full bg-[#040404] text-white"
    >
      <div className="container">
        <div className="flex h-24 w-full items-center justify-between">
          {/* Left navigation */}
          <nav className="flex items-center gap-10 text-base font-medium tracking-[0.18em] uppercase">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`header-nav-item flex items-center gap-1 text-[13px] transition ${
                  pathname === item.href
                    ? "text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {pathname === item.href && (
                  <span
                    className="inline-block translate-y-px text-[10px] text-white"
                  >
                    ▾
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Center logo/title */}
          <Link
            href="/"
            className="header-logo absolute left-1/2 -translate-x-1/2 text-2xl font-semibold tracking-[0.16em] transition hover:text-white/85"
          >
            Trümung
          </Link>

          {/* Right icons */}
          <div className="ml-auto flex items-center gap-6 text-white/80">
            <button
              aria-label="Search"
              onClick={() =>
                setOpenPanel((prev) => (prev === "search" ? null : "search"))
              }
              className="header-icon-btn cursor-pointer transition hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="11" cy="11" r="6" />
                <line x1="16" y1="16" x2="21" y2="21" />
              </svg>
            </button>

            <button
              aria-label="Account"
              onClick={() =>
                setOpenPanel((prev) => (prev === "account" ? null : "account"))
              }
              className="header-icon-btn cursor-pointer transition hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="9" r="3" />
                <path d="M6 19c0-2.5 2.239-4 6-4s6 1.5 6 4" />
              </svg>
            </button>

            <button
              aria-label="Cart"
              onClick={() =>
                setOpenPanel((prev) => (prev === "cart" ? null : "cart"))
              }
              className="header-icon-btn relative cursor-pointer transition hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M6 7h12l-1 11H7L6 7Z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
              {safeItemCount > 0 && (
                <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-black">
                  {safeItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Double bottom border with 2px gap */}
      <div className="h-px w-full bg-white/10" />
      <div className="mt-[2px] h-px w-full bg-white/10" />

      {/* Search dropdown */}
      <div
        className={`absolute left-0 right-0 top-full z-50  bg-[#040404] transition-all duration-300 ${
          openPanel === "search"
            ? "max-h-44 opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="container">
          <div className="flex w-full items-center gap-4 px-6 py-6 lg:px-10">
            <input
              type="text"
              aria-label="Search products"
              placeholder="Search products..."
              className="h-12 w-full rounded-0 border border-white/20 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/50 focus:border-white/50"
            />
            <button className="cursor-pointer h-12 rounded-0 border border-white/30 px-5 text-sm font-medium uppercase tracking-[0.12em] text-white transition duration-300 hover:text-black hover:bg-white">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Account dropdown */}
      <div
        className={`absolute right-6 top-full z-50 mt-px w-64 rounded-b-md border-x border-b border-white/15 bg-black/95 px-5 py-4 text-sm text-white/80 shadow-lg backdrop-blur transition-all duration-200 ${
          openPanel === "account"
            ? "translate-y-0 opacity-100"
            : "-translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
          Account
        </p>
        <Link
          href="/auth"
          className="mb-2 block w-full rounded-md border border-white/25 px-3 py-2 text-left text-xs font-medium uppercase tracking-[0.16em] text-white hover:border-white"
          onClick={() => setOpenPanel(null)}
        >
          Sign in
        </Link>
        <Link
          href="/auth"
          className="block w-full rounded-md bg-white px-3 py-2 text-left text-xs font-medium uppercase tracking-[0.16em] text-black hover:bg-white/90"
          onClick={() => setOpenPanel(null)}
        >
          Create account
        </Link>
      </div>

      {/* Cart dropdown */}
      <div
        className={`absolute right-6 top-full z-50 mt-px w-80 rounded-b-md border-x border-b border-white/15 bg-black/95 px-5 py-4 text-sm text-white/80 shadow-lg backdrop-blur transition-all duration-200 ${
          openPanel === "cart"
            ? "translate-y-0 opacity-100"
            : "-translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
          Cart
        </p>
        {safeItems.length === 0 ? (
          <p className="mb-3 text-xs text-white/60">
            Your bag is currently empty.
          </p>
        ) : (
          <div className="mb-3 space-y-2">
            {safeItems.slice(0, 3).map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center justify-between border-b border-white/10 pb-2 text-xs text-white/75"
              >
                <span className="max-w-[150px] truncate">{product.name}</span>
                <span>x{quantity}</span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-1 text-xs text-white/85">
              <span>Subtotal</span>
              <span>${safeSubtotal.toFixed(2)}</span>
            </div>
          </div>
        )}
        <Link
          href="/shop"
          className="block w-full rounded-md border border-white/25 px-3 py-2 text-center text-xs font-medium uppercase tracking-[0.16em] text-white hover:border-white"
          onClick={() => setOpenPanel(null)}
        >
          Continue shopping
        </Link>
        <Link
          href="/cart"
          className="mt-2 block w-full rounded-md bg-white px-3 py-2 text-center text-xs font-medium uppercase tracking-[0.16em] text-black hover:bg-white/90"
          onClick={() => setOpenPanel(null)}
        >
          View cart
        </Link>
      </div>
    </header>
  );
}

export default Header;


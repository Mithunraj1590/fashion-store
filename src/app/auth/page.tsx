"use client";

import { useState } from "react";

type AuthMode = "signin" | "signup";

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("signin");

  return (
    <main className="min-h-screen bg-[#040404] px-3 pt-16 pb-20 text-white md:px-8 md:pt-20 md:pb-28">
      <div className="container">
        <div className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XXV
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            AUTH
          </p>
        </div>

        <section className="mx-auto w-full max-w-[760px] border border-white/10 bg-black/30 p-6 md:p-8">
          <div className="mb-8 grid grid-cols-2 gap-2 border border-white/10 p-1">
            <button
              onClick={() => setMode("signin")}
              className={`h-10 text-xs tracking-[0.14em] uppercase transition ${
                mode === "signin"
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode("signup")}
              className={`h-10 text-xs tracking-[0.14em] uppercase transition ${
                mode === "signup"
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Create Account
            </button>
          </div>

          {mode === "signin" ? (
            <div>
              <h1 className="text-xl tracking-[0.08em] text-white/90 uppercase">
                Welcome Back
              </h1>
              <p className="mt-2 text-sm text-white/60">
                Sign in to access orders, saved pieces, and profile settings.
              </p>
              <div className="mt-6 space-y-3">
                <input
                  type="email"
                  placeholder="Email"
                  className="h-11 w-full border border-white/20 bg-transparent px-3 text-sm outline-none placeholder:text-white/45"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="h-11 w-full border border-white/20 bg-transparent px-3 text-sm outline-none placeholder:text-white/45"
                />
                <button className="h-11 w-full border border-white/30 text-sm tracking-[0.12em] uppercase transition hover:bg-white hover:text-black">
                  Sign In
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h1 className="text-xl tracking-[0.08em] text-white/90 uppercase">
                Create Your Account
              </h1>
              <p className="mt-2 text-sm text-white/60">
                Join to track purchases, save favorites, and checkout faster.
              </p>
              <div className="mt-6 space-y-3">
                <input
                  type="text"
                  placeholder="Full name"
                  className="h-11 w-full border border-white/20 bg-transparent px-3 text-sm outline-none placeholder:text-white/45"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="h-11 w-full border border-white/20 bg-transparent px-3 text-sm outline-none placeholder:text-white/45"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="h-11 w-full border border-white/20 bg-transparent px-3 text-sm outline-none placeholder:text-white/45"
                />
                <button className="h-11 w-full bg-white text-sm tracking-[0.12em] text-black uppercase transition hover:bg-white/90">
                  Create Account
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}


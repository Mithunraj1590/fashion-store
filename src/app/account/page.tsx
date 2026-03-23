export default function AccountPage() {
  return (
    <main className="min-h-screen bg-[#040404] px-3 pt-16 pb-20 text-white md:px-8 md:pt-20 md:pb-28">
      <div className="container">
        <div className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XXII
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            ACCOUNT
          </p>
        </div>

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="border border-white/10 bg-black/30 p-6 md:p-8">
            <h1 className="text-xl tracking-[0.08em] text-white/90 uppercase">
              Sign In
            </h1>
            <p className="mt-3 text-sm text-white/60">
              Access your orders, saved items, and profile details.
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
              <button className="h-11 w-full border border-white/30 text-sm tracking-[0.12em] text-white uppercase hover:bg-white hover:text-black transition">
                Sign In
              </button>
            </div>
          </div>

          <div className="border border-white/10 bg-black/30 p-6 md:p-8">
            <h2 className="text-xl tracking-[0.08em] text-white/90 uppercase">
              Create Account
            </h2>
            <p className="mt-3 text-sm text-white/60">
              Save shipping details, track purchases, and enjoy faster checkout.
            </p>
            <button className="mt-6 h-11 w-full bg-white text-sm tracking-[0.12em] text-black uppercase hover:bg-white/90 transition">
              Create Account
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}


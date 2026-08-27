import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 bg-[#040404] text-white">
     
      <div className="container">
        <div className="flex min-h-[540px] flex-col py-16">
          <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="mb-2 text-[28px] leading-[1.2] tracking-[0.03em] uppercase lg:text-[35px] font-secondary">
                Trumung -
              </p>
              <p className="max-w-[630px] text-[28px] leading-[1.2] tracking-[0.03em] uppercase lg:text-[35px] font-secondary">
                Shop Rare Limited Edition Pieces In Our LA and NYC Locations
              </p>
              <p className="mt-8 max-w-[500px] text-[14px] leading-relaxed text-white/55">
                Placeholder text helps maintain the structure and appearance of
                the layout while the content is being developed. Here&apos;s an
                extra line to create some length difference.
              </p>
            </div>

            <div className="md:col-span-3 md:pt-12">
              <label
                htmlFor="footer-email"
                className="mb-3 block text-[11px] uppercase tracking-[0.14em] text-white/60"
              >
                Email
              </label>
              <input
                id="footer-email"
                type="email"
                aria-label="Email address for exclusive deals"
                className="w-full border-b border-white/30 bg-transparent pb-2 text-sm text-white outline-none placeholder:text-white/35"
                placeholder=""
              />
              <button className="mt-4 block max-w-max cursor-pointer ml-auto text-sm uppercase tracking-[0.08em] text-white/85 underline underline-offset-4 transition hover:text-white">
                Get Exclusive Deals
              </button>
            </div>

            <div className="md:col-span-3 md:pt-12">
              <div className="flex flex-col items-start gap-5 md:items-end">
                <Link
                  href="/shipping"
                  className="text-[11px] uppercase tracking-[0.12em] text-white/75 underline underline-offset-4 transition hover:text-white"
                >
                  Shipping & Returns
                </Link>
                <Link
                  href="/privacy"
                  className="text-[11px] uppercase tracking-[0.12em] text-white/75 underline underline-offset-4 transition hover:text-white"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-auto flex items-end justify-between pt-24 text-[12px] ">
            <p className="text-white/45">All rights reserved Trumung 2026</p>
            <p><Link href="https://mithuns.vercel.app" className="text-white/45 hover:text-white transition">mithuns.vercel.app</Link></p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


import Link from "next/link";

export const metadata = {
  title: "Shipping & Returns | Fashora",
  description: "Complimentary worldwide shipping, effortless returns, and delivery standards.",
};

export default function ShippingPage() {
  const policies = [
    {
      roman: "I",
      title: "Complimentary Worldwide Delivery",
      desc: "We offer carbon-neutral express delivery on all orders worldwide. Each piece is hand-packed in our signature archival garment boxes with custom garment dust covers.",
      details: [
        "Domestic Express (USA): 1–2 business days",
        "European Atelier Delivery: 2–3 business days",
        "International Priority: 3–5 business days with full door-to-door tracking",
      ],
    },
    {
      roman: "II",
      title: "Effortless Returns & Exchanges",
      desc: "We accept returns within 14 days of delivery. Items must remain unworn, unaltered, with original security tags attached and in original packaging.",
      details: [
        "Complimentary prepaid return labels included with all shipments",
        "Instant exchange processing upon courier pickup scan",
        "Refunds credited to original payment method within 3–5 business days",
      ],
    },
    {
      roman: "III",
      title: "Bespoke & Limited Editions",
      desc: "Numbered archival pieces and customized tailoring undergo secondary quality certification prior to dispatch. Specialized white-glove courier handling applies.",
      details: [
        "Direct signature required upon receipt for all orders over $500",
        "Insured transit protection against damage or loss in transit",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#040404] px-3 pt-16 pb-24 text-white md:px-8 md:pt-20 md:pb-32">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XXIII
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            SERVICES & POLICY
          </p>
        </div>

        <div className="mb-16 text-left">
          <p className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
            Client Care
          </p>
          <h1 className="font-secondary mt-3 text-[48px] leading-[0.95] text-white md:text-[76px]">
            Shipping & Returns
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">
            Crafted with precision, delivered with care. Review our dispatch timelines, complimentary global transit, and simplified exchange policy.
          </p>
        </div>

        {/* Policies Grid */}
        <div className="space-y-8">
          {policies.map((item) => (
            <section
              key={item.title}
              className="border border-white/10 bg-black/30 p-6 md:p-10 transition duration-300 hover:border-white/25"
            >
              <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                <span className="text-sm font-semibold tracking-widest text-white/40">
                  {item.roman}
                </span>
                <h2 className="text-lg md:text-xl font-light uppercase tracking-[0.08em] text-white/90">
                  {item.title}
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                {item.desc}
              </p>
              <ul className="mt-6 space-y-2 border-l border-white/15 pl-4">
                {item.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="text-xs tracking-wide text-white/55 leading-relaxed"
                  >
                    • {detail}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* CTA Footer */}
        <div className="mt-16 border border-white/10 bg-[#0a0a0a] p-8 text-center md:p-12">
          <h3 className="font-secondary text-3xl text-white md:text-4xl">
            Need Personal Assistance?
          </h3>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-white/55">
            Our atelier concierge team is available 24/7 for bespoke sizing consultation and urgent shipment arrangements.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="border border-white/30 px-6 py-3 text-xs tracking-[0.14em] uppercase text-white transition hover:bg-white hover:text-black"
            >
              Continue Shopping
            </Link>
            <Link
              href="/about"
              className="border border-white/10 bg-white/5 px-6 py-3 text-xs tracking-[0.14em] uppercase text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              About the Atelier
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

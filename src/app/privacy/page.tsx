import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Fashora",
  description: "Our commitment to client privacy, digital data security, and confidentiality standards.",
};

export default function PrivacyPage() {
  const sections = [
    {
      heading: "1. Information We Collect",
      body: "When you browse our online boutique, register for an account, or acquire limited editions, we collect personal information including your name, contact email, delivery address, and encrypted payment tokens necessary to fulfill your request.",
    },
    {
      heading: "2. Atelier Confidentiality & Security",
      body: "We implement advanced encryption protocols (SSL/TLS 256-bit) across all checkout transactions. We never sell, lease, or distribute your private client information to outside brokers or third-party marketing entities.",
    },
    {
      heading: "3. Digital Cookies & Preferences",
      body: "Our web platform uses essential cookies to preserve your cart selections, bag contents, and layout preferences across sessions. You may manage cookie permissions directly in your browser preferences.",
    },
    {
      heading: "4. Your Client Rights",
      body: "Under applicable data protection laws (including GDPR and CCPA), you reserve the unconditional right to access, rectify, or request complete removal of your personal profile and order history from our servers at any time.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#040404] px-3 pt-16 pb-24 text-white md:px-8 md:pt-20 md:pb-32">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="mb-14 flex items-center justify-between border-b border-white/20 pb-4">
          <p className="text-3xl font-semibold uppercase tracking-[0.08em] text-white/90">
            XXIV
          </p>
          <p className="text-lg font-medium uppercase tracking-[0.08em] text-white/90">
            PRIVACY
          </p>
        </div>

        <div className="mb-14 text-left">
          <p className="text-[12px] tracking-[0.24em] text-white/60 uppercase">
            Legal & Trust
          </p>
          <h1 className="font-secondary mt-3 text-[48px] leading-[0.95] text-white md:text-[76px]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Effective Date: January 2026. This policy outlines our protocols for data protection, confidentiality, and your user rights.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {sections.map((sec) => (
            <article key={sec.heading} className="py-8 md:py-10">
              <h2 className="text-base md:text-lg font-medium tracking-[0.08em] uppercase text-white/90">
                {sec.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                {sec.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-between text-xs tracking-wider uppercase text-white/40">
          <span>Trümung Archive Edition</span>
          <Link
            href="/shop"
            className="text-white/80 underline underline-offset-4 transition hover:text-white"
          >
            Return to Store
          </Link>
        </div>
      </div>
    </main>
  );
}

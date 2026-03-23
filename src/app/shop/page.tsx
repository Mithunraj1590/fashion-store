import { ShopGridWidget, ShopHeroWidget } from "../../widgets/ShopSections";

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#040404] text-white">
      <ShopHeroWidget />
      <ShopGridWidget />
    </main>
  );
}


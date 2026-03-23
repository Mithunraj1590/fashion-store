import HomeBanner from "../widgets/homebanner";
import LimitedCollection from "../widgets/LimitedCollection";
import HomeShopCollection from "../widgets/HomeShopCollection";
import AboutUsWidget from "../widgets/AboutUsWidget";
import HomeAricle from "../widgets/HomeArticle";  
import UpcomingSpecialsWidget from "../widgets/UpcomingSpecialsWidget";
import AuroraJourneyWidget from "../widgets/AuroraJourneyWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#040404] text-white">
      <HomeBanner />
      <LimitedCollection />
      <HomeShopCollection />
      <HomeAricle />
      <AboutUsWidget />
      <UpcomingSpecialsWidget />
      <AuroraJourneyWidget />
    </main>
  );
}

import {
  AboutHeroWidget,
  AboutManifestoWidget,
  AboutTeamWidget,
  AboutTimelineWidget,
  AboutValuesWidget,
} from "../../widgets/AboutSections";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#040404] text-white">
      <AboutHeroWidget />
      <AboutValuesWidget />
      <AboutTimelineWidget />
      <AboutTeamWidget />
      <AboutManifestoWidget />
    </main>
  );
}


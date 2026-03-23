import {
  LookbookCtaWidget,
  LookbookGalleryWidget,
  LookbookHeroWidget,
  LookbookNotesWidget,
  LookbookStorylineWidget,
} from "../../widgets/LookbookSections";

export default function LookbookPage() {
  return (
    <main className="min-h-screen bg-[#040404] text-white">
      <LookbookHeroWidget />
      <LookbookGalleryWidget />
      <LookbookStorylineWidget />
      <LookbookNotesWidget />
      <LookbookCtaWidget />
    </main>
  );
}


import TodayStrip from "@/components/TodayStrip";
import PhaseTabs from "@/components/PhaseTabs";
import SubjectPanels from "@/components/SubjectPanels";
import ProgressReviewPanel from "@/components/ProgressReviewPanel";

export default function Home() {
  return (
    <div className="px-5 md:px-10 py-8 md:py-10 max-w-5xl">
      <TodayStrip />
      <ProgressReviewPanel />
      <PhaseTabs />
      <div className="mt-14">
        <SubjectPanels />
      </div>
    </div>
  );
}

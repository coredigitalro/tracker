import TodayStrip from "@/components/TodayStrip";
import PhaseTabs from "@/components/PhaseTabs";
import SubjectPanels from "@/components/SubjectPanels";

export default function Home() {
  return (
    <div className="px-5 md:px-10 py-8 md:py-10 max-w-5xl">
      <TodayStrip />
      <PhaseTabs />
      <div className="mt-14">
        <SubjectPanels />
      </div>
    </div>
  );
}

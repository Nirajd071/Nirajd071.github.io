import { Metadata } from "next";
import PageHeading from "@/app/components/shared/PageHeading";
import RoadmapExplorer from "@/app/components/pages/RoadmapExplorer";
import { Slide } from "@/app/animation/Slide";
import { blueprintOverview } from "@/app/data/roadmap";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "2026–2031 AI Systems & Full-Stack Engineering Blueprint for Niraj Kumar Das — 6 Macro-Phases, Appendix A Flagship Living Labs, 11-Point Production Standard, and Seminal Papers Canon.",
};

export default function RoadmapPage() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="2026–2031 Engineering Blueprint"
        description={blueprintOverview.subtitle}
      />

      <Slide delay={0.1}>
        <RoadmapExplorer />
      </Slide>
    </main>
  );
}

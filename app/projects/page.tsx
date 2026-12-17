import { Metadata } from "next";
import PageHeading from "@/app/components/shared/PageHeading";
import ProjectsGrid from "@/app/components/pages/ProjectsGrid";
import { Slide } from "@/app/animation/Slide";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore AI/ML, clinical RAG, industrial multi-agent, telemetry, audio ML, and Linux networking repositories by Niraj Kumar Das.",
};

export default function ProjectsPage() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="Projects"
        description="Every repository here is public, MIT-licensed, and built end-to-end—spanning gated clinical RAG, multi-agent PLC code generation, predictive IoT telemetry, multilingual NLLB services, and Linux kernel-level networking. Metrics reflect shipped code; AI flagship pages also outline planned 2026–2031 Living Lab upgrades separately."
      />

      <Slide delay={0.1}>
        <ProjectsGrid />
      </Slide>
    </main>
  );
}

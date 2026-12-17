import { Metadata } from "next";
import PageHeading from "@/app/components/shared/PageHeading";
import ProjectsGrid from "@/app/components/pages/ProjectsGrid";
import ProjectsEvolution from "@/app/components/pages/ProjectsEvolution";
import { Slide } from "@/app/animation/Slide";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore AI/ML, clinical RAG, industrial multi-agent, telemetry, audio ML, and Linux networking repositories, Living Lab upgrades, and production standards by Niraj Kumar Das.",
};

export default function ProjectsPage() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="Projects &amp; Portfolio"
        description="Every repository here is public, MIT-licensed, and built end-to-end—spanning gated clinical RAG, multi-agent PLC code generation, predictive IoT telemetry, multilingual NLLB services, and Linux kernel-level networking, alongside the Living Lab upgrades and 11-point production standard guiding their evolution."
      />

      <Slide delay={0.1}>
        <ProjectsGrid />
        <ProjectsEvolution />
      </Slide>
    </main>
  );
}

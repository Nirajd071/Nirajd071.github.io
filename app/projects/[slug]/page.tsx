import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/app/data/portfolio";
import { getLivingLabEvolution } from "@/app/data/standards";
import { Slide } from "@/app/animation/Slide";
import {
  BiLeftArrowAlt,
  BiLinkExternal,
  BiLogoGithub,
  BiRightArrowAlt,
} from "react-icons/bi";

type Props = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.name,
    description: project.tagline,
  };
}

export default function ProjectDetail({ params }: Props) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();
  const livingLab = getLivingLabEvolution(project.slug);

  return (
    <main className="max-w-5xl mx-auto md:px-16 px-6">
      <Slide>
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-x-1.5 text-sm dark:text-zinc-400 text-zinc-600 hover:dark:text-primary-color hover:text-tertiary-color mb-6"
          >
            <BiLeftArrowAlt className="text-lg" /> Back to Projects
          </Link>

          <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
                  {project.category}
                </span>
                <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded dark:bg-primary-color/10 bg-tertiary-color/10 dark:text-primary-color text-tertiary-color border dark:border-primary-color/25 border-tertiary-color/25">
                  Shipped Today
                </span>
                {livingLab && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded dark:bg-zinc-800 bg-zinc-200 dark:text-zinc-300 text-zinc-700">
                    Living Lab: {livingLab.domainEdge}
                  </span>
                )}
              </div>
              <h1 className="font-incognito font-black tracking-tight sm:text-5xl text-3xl mt-1">
                {project.name}
              </h1>
            </div>

            <div className="flex items-center gap-x-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  rel="noreferrer noopener"
                  target="_blank"
                  className="flex items-center gap-x-2 dark:bg-primary-bg bg-zinc-100 dark:text-white text-zinc-800 border dark:border-zinc-800 border-zinc-200 hover:dark:border-zinc-600 hover:border-zinc-300 rounded-md px-4 py-2 text-sm font-medium duration-200"
                >
                  <BiLinkExternal aria-hidden="true" /> Live Demo
                </a>
              )}
              <a
                href={project.repoUrl}
                rel="noreferrer noopener"
                target="_blank"
                className="flex items-center gap-x-2 dark:bg-secondary-color bg-tertiary-color dark:text-zinc-900 text-white rounded-md px-4 py-2 text-sm font-semibold duration-200 hover:opacity-90"
              >
                <BiLogoGithub aria-hidden="true" className="text-lg" /> View on GitHub
              </a>
            </div>
          </div>

          <p className="text-base dark:text-zinc-400 text-zinc-600 leading-relaxed max-w-3xl">
            {project.tagline}
          </p>
        </div>

        <div className="relative w-full aspect-[1200/630] rounded-xl overflow-hidden border dark:border-zinc-800 border-zinc-200 mb-8 bg-zinc-950">
          <Image
            src={project.coverImage}
            alt={project.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="grid sm:grid-cols-4 grid-cols-2 gap-3 mb-10">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-lg p-4"
            >
              <div className="font-incognito text-xl font-bold dark:text-primary-color text-tertiary-color">
                {metric.value}
              </div>
              <div className="text-xs dark:text-zinc-400 text-zinc-600 mt-1">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8 dark:text-zinc-300 text-zinc-700 leading-relaxed">
          <section>
            <h2 className="font-incognito text-2xl font-bold dark:text-white text-zinc-900 mb-3">
              Problem &amp; Overview
            </h2>
            <p className="dark:text-zinc-400 text-zinc-600">{project.overview}</p>
          </section>

          <section>
            <h2 className="font-incognito text-2xl font-bold dark:text-white text-zinc-900 mb-3">
              Architecture &amp; Engineering Decisions
            </h2>
            <ul className="space-y-2.5 list-disc pl-5 dark:text-zinc-400 text-zinc-600">
              {project.architecture.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-incognito text-2xl font-bold dark:text-white text-zinc-900 mb-3">
              Verification &amp; Results
            </h2>
            <ul className="space-y-2.5 list-disc pl-5 dark:text-zinc-400 text-zinc-600">
              {project.verification.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-incognito text-2xl font-bold dark:text-white text-zinc-900 mb-3">
              Tech Stack (Shipped)
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-3 py-1 rounded-md dark:bg-primary-bg bg-zinc-100 border dark:border-zinc-800 border-zinc-200 dark:text-zinc-200 text-zinc-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {livingLab && (
            <section className="rounded-xl p-6 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full dark:bg-amber-500/10 bg-amber-500/15 dark:text-amber-300 text-amber-700 border dark:border-amber-500/30 border-amber-500/30 mb-2">
                    Planned Milestones · Not Yet Built
                  </span>
                  <h2 className="font-incognito text-2xl font-bold dark:text-white text-zinc-900">
                    Living Lab Evolution Upgrades
                  </h2>
                </div>
                <Link
                  href="/projects#evolution"
                  className="inline-flex items-center gap-x-1 text-sm font-medium dark:text-primary-color text-tertiary-color hover:underline"
                >
                  All Flagships &amp; Standards <BiRightArrowAlt />
                </Link>
              </div>
              <p className="text-xs dark:text-zinc-400 text-zinc-600 mb-4">
                Instead of building throwaway toy demos, upcoming engineering iterations layer evaluation gates, security red-teaming, durable orchestration, and serving benchmarks directly onto this repository:
              </p>
              <div className="grid sm:grid-cols-2 grid-cols-1 gap-3">
                {livingLab.plannedUpgrades.map((upgrade) => (
                  <div
                    key={upgrade.focusArea}
                    className="p-4 rounded-lg dark:bg-zinc-900/60 bg-white border dark:border-zinc-800 border-zinc-200"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono font-semibold dark:text-primary-color text-tertiary-color">
                        {upgrade.track}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {upgrade.focusArea}
                      </span>
                    </div>
                    <p className="text-xs dark:text-zinc-300 text-zinc-700 leading-relaxed">
                      {upgrade.milestone}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </Slide>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/app/data/portfolio";
import { getLivingLabEvolution } from "@/app/data/standards";
import { BiLogoGithub, BiRightArrowAlt } from "react-icons/bi";

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "RAG & NLP",
  "Agents & Industrial AI",
  "Full-Stack & Audio ML",
  "Linux Systems",
];

export default function ProjectsGrid() {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.category === selected);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => {
          const active = selected === cat;
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium border duration-150 ${
                active
                  ? "dark:bg-secondary-color bg-tertiary-color dark:text-zinc-900 text-white border-transparent"
                  : "dark:bg-primary-bg bg-zinc-50 dark:border-zinc-800 border-zinc-200 dark:text-zinc-300 text-zinc-700 hover:dark:border-zinc-600 hover:border-zinc-300"
              }`}
            >
              {cat} <span className="opacity-75 text-xs">({count})</span>
            </button>
          );
        })}
      </div>

      <section className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mb-12">
        {filtered.map((project) => {
          const lab = getLivingLabEvolution(project.slug);
          return (
            <div
              key={project.slug}
              className="flex flex-col justify-between dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 dark:hover:border-zinc-600 hover:border-zinc-300 p-5 rounded-xl duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded dark:bg-primary-color/10 bg-tertiary-color/10 dark:text-primary-color text-tertiary-color">
                    Shipped
                  </span>
                  {lab && (
                    <span className="text-[11px] font-mono text-zinc-500">
                      {lab.domainEdge}
                    </span>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="flex items-center gap-x-4 group mb-3"
                >
                  <div
                    className={`h-14 w-14 flex-shrink-0 rounded-lg bg-gradient-to-br ${project.iconBg} border dark:border-zinc-700 border-zinc-200 grid place-items-center font-incognito font-bold text-base`}
                  >
                    {project.shortIcon}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold tracking-wide group-hover:dark:text-primary-color group-hover:text-tertiary-color duration-200">
                      {project.name}
                    </h2>
                    <span className="text-xs font-mono text-zinc-500">
                      {project.category}
                    </span>
                  </div>
                </Link>

                <p className="text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed mb-4">
                  {project.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.slice(0, 5).map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-mono px-2 py-0.5 rounded dark:bg-zinc-800/60 bg-white border dark:border-zinc-800 border-zinc-200 dark:text-zinc-300 text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t dark:border-zinc-800 border-zinc-200 text-sm">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-x-1 font-medium dark:text-primary-color text-tertiary-color hover:underline"
                >
                  Case study <BiRightArrowAlt />
                </Link>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-x-1.5 dark:text-zinc-400 text-zinc-600 hover:dark:text-white hover:text-zinc-900"
                >
                  <BiLogoGithub className="text-base" /> Code
                </a>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

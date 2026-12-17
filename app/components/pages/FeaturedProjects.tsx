import Link from "next/link";
import { projects } from "@/app/data/portfolio";
import { getLivingLabEvolution } from "@/app/data/roadmap";
import { Slide } from "@/app/animation/Slide";
import { BiRightArrowAlt } from "react-icons/bi";

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="mt-28">
      <Slide delay={0.14}>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-incognito text-4xl font-bold tracking-tight mb-3">
              Featured Systems
            </h2>
            <p className="dark:text-zinc-400 text-zinc-600 max-w-2xl">
              Selected production-oriented AI, multi-agent, and telemetry repositories built from first principles.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-x-1.5 text-sm font-medium dark:text-primary-color text-tertiary-color hover:underline"
          >
            Explore all {projects.length} projects <BiRightArrowAlt className="text-lg" />
          </Link>
        </div>
      </Slide>

      <Slide delay={0.16}>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
          {featured.map((project) => {
            const lab = getLivingLabEvolution(project.slug);
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col justify-between dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 dark:hover:border-zinc-600 hover:border-zinc-300 rounded-xl p-6 duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-x-3 mb-4">
                    <div className="flex items-center gap-x-3">
                      <div
                        className={`h-11 w-11 rounded-lg bg-gradient-to-br ${project.iconBg} border dark:border-zinc-700 border-zinc-200 grid place-items-center font-incognito font-bold text-sm`}
                      >
                        {project.shortIcon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold group-hover:dark:text-primary-color group-hover:text-tertiary-color duration-200">
                          {project.name}
                        </h3>
                        <span className="text-xs font-mono text-zinc-500">
                          {project.category}
                          {lab ? ` · ${lab.plannedUpgrades.length} Roadmap Upgrades` : ""}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md dark:bg-primary-color/10 bg-tertiary-color/10 dark:text-primary-color text-tertiary-color border dark:border-primary-color/20 border-tertiary-color/20">
                      {project.metrics[0]?.value}
                    </span>
                  </div>

                  <p className="text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed mb-4">
                    {project.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t dark:border-zinc-800/70 border-zinc-200/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2 py-0.5 rounded dark:bg-zinc-800/60 bg-white border dark:border-zinc-800 border-zinc-200 dark:text-zinc-300 text-zinc-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider dark:text-zinc-400 text-zinc-500">
                    Shipped
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Slide>
    </section>
  );
}

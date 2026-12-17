import Link from "next/link";
import {
  engineeringFocus,
  engineeringPrinciples,
  flagshipMatrix,
  readMeStandard11,
} from "@/app/data/standards";
import { BiRightArrowAlt } from "react-icons/bi";
import { HiShieldCheck } from "react-icons/hi";

export default function ProjectsEvolution() {
  return (
    <section id="evolution" className="mt-20 pt-14 border-t dark:border-zinc-800 border-zinc-200 space-y-12">
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
              Portfolio Architecture · Living Labs
            </span>
            <h2 className="font-incognito text-4xl font-bold tracking-tight mt-1 mb-3">
              Flagship Evolution &amp; Engineering Standards
            </h2>
            <p className="dark:text-zinc-400 text-zinc-600 max-w-3xl">
              {engineeringFocus.nicheEdge.description}
            </p>
          </div>
        </div>

        <div className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-5 flex sm:flex-row flex-col items-start gap-4">
          <HiShieldCheck
            className="text-2xl flex-shrink-0 dark:text-primary-color text-tertiary-color mt-0.5"
            aria-hidden="true"
          />
          <div className="text-sm dark:text-zinc-300 text-zinc-700 leading-relaxed">
            <strong className="dark:text-white text-zinc-900">
              Strict Shipped-vs-Planned Separation:
            </strong>{" "}
            Instead of discarding repositories after initial release, existing AI flagships serve as long-lived labs for evaluation CI gates, OWASP security hardening, durable agent protocols, and serving benchmarks. Upcoming milestones below are explicitly labeled as{" "}
            <em>Planned Upgrades</em> until implemented and verified.
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {flagshipMatrix.map((row) => (
          <div
            key={row.slug}
            className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-incognito text-2xl font-bold">{row.name}</h3>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full dark:bg-zinc-800 bg-zinc-200 dark:text-zinc-300 text-zinc-700">
                  {row.domainEdge}
                </span>
              </div>
              <Link
                href={`/projects/${row.slug}`}
                className="inline-flex items-center gap-x-1 text-sm font-medium dark:text-primary-color text-tertiary-color hover:underline"
              >
                Inspect Shipped Case Study <BiRightArrowAlt />
              </Link>
            </div>

            <div className="grid lg:grid-cols-3 grid-cols-1 gap-4">
              <div className="dark:bg-zinc-900/60 bg-white border dark:border-primary-color/30 border-tertiary-color/30 rounded-lg p-4">
                <div className="text-[11px] font-mono uppercase dark:text-primary-color text-tertiary-color mb-1.5">
                  Shipped Today
                </div>
                <p className="text-xs dark:text-zinc-300 text-zinc-700 leading-relaxed">
                  {row.shippedFoundation}
                </p>
              </div>

              <div className="lg:col-span-2 grid sm:grid-cols-2 grid-cols-1 gap-3">
                {row.plannedUpgrades.map((up) => (
                  <div
                    key={up.focusArea}
                    className="dark:bg-zinc-900/40 bg-white border dark:border-zinc-800 border-zinc-200 rounded-lg p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1">
                      <span className="dark:text-amber-300 text-amber-700 font-semibold">
                        {up.track}
                      </span>
                      <span className="text-zinc-500">{up.focusArea}</span>
                    </div>
                    <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                      {up.milestone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 grid-cols-1 gap-6">
        <div className="lg:col-span-2 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6">
          <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
            Quality Bar
          </span>
          <h3 className="font-incognito text-2xl font-bold mt-1 mb-3">
            11-Point Production README Standard
          </h3>
          <p className="text-xs dark:text-zinc-400 text-zinc-600 mb-4 leading-relaxed">
            Target release checklist applied across flagship repositories for reproducibility, eval baselines, cost limits, and threat modeling.
          </p>
          <ol className="space-y-2 text-xs dark:text-zinc-300 text-zinc-700">
            {readMeStandard11.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono dark:text-primary-color text-tertiary-color font-semibold">
                  {String(idx + 1).padStart(2, "0")}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-3 grid sm:grid-cols-2 grid-cols-1 gap-5">
          {engineeringPrinciples.map((group) => (
            <div
              key={group.heading}
              className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6"
            >
              <h3 className="font-incognito text-xl font-bold mb-4 dark:text-primary-color text-tertiary-color">
                {group.heading}
              </h3>
              <ul className="space-y-4">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <div className="text-sm font-semibold dark:text-white text-zinc-900">
                      {item.title}
                    </div>
                    <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed mt-0.5">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import HeroSvg from "./assets/icons/HeroSvg";
import Job from "./components/pages/Job";
import FeaturedProjects from "./components/pages/FeaturedProjects";
import Social from "./components/shared/Social";
import { Slide } from "./animation/Slide";
import GithubCalendarComponent from "./components/pages/GithubCalendarComponent";
import { profile } from "./data/portfolio";
import { blueprintOverview, masteryProtocol } from "./data/roadmap";
import { BiRightArrowAlt } from "react-icons/bi";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6 lg:mt-24 mt-16">
      <section className="flex xl:flex-row flex-col xl:items-center items-start xl:justify-between justify-between gap-x-12 mb-16">
        <div className="lg:max-w-2xl max-w-2xl">
          <Slide>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="inline-block text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full dark:bg-primary-color/10 bg-tertiary-color/10 dark:text-primary-color text-tertiary-color border dark:border-primary-color/30 border-tertiary-color/30">
                B.Tech AI &amp; DS · KPRIET &apos;27 · CGPA 8.78
              </span>
              <Link
                href="/roadmap"
                className="inline-flex items-center gap-x-1 text-xs font-mono px-3 py-1 rounded-full dark:bg-primary-bg bg-zinc-100 border dark:border-zinc-800 border-zinc-200 dark:text-zinc-300 text-zinc-700 hover:dark:border-primary-color/50 hover:border-tertiary-color/50 duration-150"
              >
                2026–2031 Blueprint <BiRightArrowAlt />
              </Link>
            </div>
            <h1 className="font-incognito font-semibold tracking-tight text-3xl sm:text-5xl mb-6 lg:leading-[3.7rem] leading-tight">
              {profile.headline}
            </h1>
            <p className="text-base dark:text-zinc-400 text-zinc-600 leading-relaxed">
              {profile.shortBio}
            </p>
          </Slide>
          <Slide delay={0.1}>
            <Social type="social" />
          </Slide>
        </div>
        <Slide delay={0.14}>
          <HeroSvg />
        </Slide>
      </section>

      <GithubCalendarComponent />
      <FeaturedProjects />

      <section className="mt-28">
        <Slide delay={0.14}>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color mb-2">
                {blueprintOverview.horizon} Engineering Architecture
              </span>
              <h2 className="font-incognito text-4xl font-bold tracking-tight mb-3">
                First-Principles Protocol &amp; Living Labs
              </h2>
              <p className="dark:text-zinc-400 text-zinc-600 max-w-2xl">
                Every flagship repository follows a 4-stage methodology—raw primitives before frameworks, deliberate failure injection, and scheduled roadmap evolution rather than throwaway demos.
              </p>
            </div>
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-x-1.5 text-sm font-medium dark:text-primary-color text-tertiary-color hover:underline"
            >
              Read full 5-year blueprint <BiRightArrowAlt className="text-lg" />
            </Link>
          </div>
        </Slide>

        <Slide delay={0.16}>
          <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 mb-6">
            {masteryProtocol.map((step) => (
              <div
                key={step.stage}
                className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-semibold dark:text-primary-color text-tertiary-color">
                    {step.stage}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {step.allocation}
                  </span>
                </div>
                <h3 className="font-incognito text-lg font-bold mb-2">
                  {step.title}
                </h3>
                <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6 flex lg:flex-row flex-col lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color mb-1">
                {blueprintOverview.nicheEdge.badge}
              </span>
              <h3 className="font-incognito text-xl font-bold mb-1.5">
                {blueprintOverview.nicheEdge.title}
              </h3>
              <p className="text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed">
                {blueprintOverview.nicheEdge.description}
              </p>
            </div>
            <Link
              href="/roadmap"
              className="flex-shrink-0 inline-flex items-center justify-center gap-x-2 px-5 py-2.5 rounded-lg dark:bg-secondary-color bg-tertiary-color dark:text-zinc-900 text-white text-sm font-semibold hover:opacity-90 duration-150"
            >
              Explore Roadmap <BiRightArrowAlt className="text-lg" />
            </Link>
          </div>
        </Slide>
      </section>

      <Job />
    </main>
  );
}

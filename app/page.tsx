import HeroSvg from "./assets/icons/HeroSvg";
import Job from "./components/pages/Job";
import FeaturedProjects from "./components/pages/FeaturedProjects";
import Social from "./components/shared/Social";
import { Slide } from "./animation/Slide";
import GithubCalendarComponent from "./components/pages/GithubCalendarComponent";
import { profile } from "./data/portfolio";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6 lg:mt-24 mt-16">
      <section className="flex xl:flex-row flex-col xl:items-center items-start xl:justify-between justify-between gap-x-12 mb-16">
        <div className="lg:max-w-2xl max-w-2xl">
          <Slide>
            <span className="inline-block text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full dark:bg-primary-color/10 bg-tertiary-color/10 dark:text-primary-color text-tertiary-color border dark:border-primary-color/30 border-tertiary-color/30 mb-5">
              B.Tech AI &amp; DS · KPRIET &apos;27 · CGPA 8.78
            </span>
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
      <Job />
    </main>
  );
}

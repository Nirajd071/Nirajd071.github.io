import { Metadata } from "next";
import Link from "next/link";
import {
  BiEnvelope,
  BiLinkExternal,
  BiRightArrowAlt,
  BiSolidDownload,
} from "react-icons/bi";
import Usage from "@/app/components/pages/Usage";
import { Slide } from "@/app/animation/Slide";
import { profile } from "@/app/data/portfolio";
import { engineeringPrinciples, masteryProtocol } from "@/app/data/standards";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Niraj Kumar Das — education, AI/ML engineering background, and daily technical stack.",
};

export default function About() {
  return (
    <main className="relative lg:max-w-7xl mx-auto max-w-3xl md:px-16 px-6">
      <section className="relative grid lg:grid-cols-custom grid-cols-1 gap-x-10 justify-items-center">
        <div className="order-2 lg:order-none w-full">
          <Slide>
            <h1 className="font-incognito font-semibold tracking-tight sm:text-5xl text-3xl lg:leading-tight mb-8">
              I&apos;m {profile.fullName}. From Nepal, building reliable AI systems in {profile.location.split(",")[0]}.
            </h1>

            <div className="space-y-5 dark:text-zinc-400 text-zinc-600 leading-relaxed text-base">
              {profile.fullBioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-xl dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h2 className="font-incognito text-2xl font-semibold dark:text-white text-zinc-900">
                  Academic Background
                </h2>
                <span className="text-xs font-mono text-zinc-500">
                  Janakpur, Nepal → Coimbatore, India
                </span>
              </div>

              <div className="space-y-5">
                {profile.educationHistory.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className={
                      idx > 0
                        ? "pt-4 border-t dark:border-zinc-800/80 border-zinc-200/80"
                        : ""
                    }
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
                        {edu.level}
                      </span>
                      <span className="text-xs font-mono text-zinc-500">
                        {edu.period}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
                      <span className="font-semibold dark:text-zinc-100 text-zinc-900">
                        {edu.institution}
                      </span>
                      <span className="text-xs font-mono font-semibold dark:text-primary-color text-tertiary-color">
                        {edu.score}
                      </span>
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5">
                      {edu.board} · {edu.location}
                    </div>
                    <p className="text-xs dark:text-zinc-400 text-zinc-600 mt-1.5 leading-relaxed">
                      {edu.highlights}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Slide>
        </div>

        <aside className="flex flex-col lg:justify-self-center justify-self-start gap-y-6 lg:order-1 order-none mb-12 w-full max-w-[380px]">
          <Slide delay={0.1}>
            <div className="sticky top-10">
              <div className="rounded-2xl mb-4 p-8 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 relative overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                  <span className="h-14 w-14 rounded-xl bg-gradient-to-br from-emerald-400/20 to-teal-500/10 border dark:border-primary-color/40 border-tertiary-color/40 grid place-items-center font-incognito font-bold text-2xl dark:text-primary-color text-tertiary-color">
                    ND
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full dark:bg-primary-color/10 bg-tertiary-color/10 dark:text-primary-color text-tertiary-color">
                    Open to Roles
                  </span>
                </div>
                <h2 className="font-incognito text-2xl font-bold mb-1">
                  {profile.fullName}
                </h2>
                <p className="text-sm dark:text-zinc-400 text-zinc-600 mb-6">
                  AI/ML &amp; GenAI Systems Engineer · Python/TS Backend
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-4 border-t dark:border-zinc-800 border-zinc-200">
                  <div>
                    <span className="text-zinc-500 block">DEGREE</span>
                    <span className="dark:text-zinc-200 text-zinc-800 font-semibold">
                      B.Tech AI &amp; DS
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">CGPA</span>
                    <span className="dark:text-primary-color text-tertiary-color font-semibold">
                      8.78 / 10
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">GRADUATION</span>
                    <span className="dark:text-zinc-200 text-zinc-800 font-semibold">
                      May 2027
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">GRADE X / XII</span>
                    <span className="dark:text-zinc-200 text-zinc-800 font-semibold">
                      4.00 / 3.53 GPA
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">ORIGIN</span>
                    <span className="dark:text-zinc-200 text-zinc-800 font-semibold">
                      Janakpur, Nepal
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">REPOS</span>
                    <span className="dark:text-zinc-200 text-zinc-800 font-semibold">
                      7 Public Systems
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col text-center gap-y-4">
                <div className="flex items-center gap-x-3">
                  <a
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center text-center gap-x-2 basis-[86%] dark:bg-primary-bg bg-zinc-100 border dark:border-zinc-800 border-zinc-200 dark:hover:border-zinc-600 hover:border-zinc-300 rounded-md py-2.5 text-base font-incognito font-semibold"
                  >
                    View Résumé <BiLinkExternal className="text-base" />
                  </a>
                  <a
                    href={profile.resumePath}
                    download="Niraj_Kumar_Das_Resume.pdf"
                    className="flex items-center justify-center text-center dark:text-primary-color text-tertiary-color basis-[14%] dark:bg-primary-bg bg-zinc-100 border dark:border-zinc-800 border-zinc-200 dark:hover:border-zinc-600 hover:border-zinc-300 rounded-md py-3 text-lg"
                    title="Download Resume PDF"
                  >
                    <BiSolidDownload className="text-lg" aria-label="Download Resume" />
                  </a>
                </div>

                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-center gap-x-2 text-sm dark:text-zinc-300 text-zinc-700 hover:dark:text-primary-color hover:text-tertiary-color duration-200"
                >
                  <BiEnvelope className="text-lg" />
                  {profile.email}
                </a>
              </div>
            </div>
          </Slide>
        </aside>
      </section>

      <Slide delay={0.14}>
        <Usage />
      </Slide>

      <Slide delay={0.16}>
        <section className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
                Engineering Standards
              </span>
              <h2 className="font-incognito text-4xl mt-1 mb-3 font-bold tracking-tight">
                4-Stage Engineering Protocol &amp; Standards
              </h2>
              <p className="dark:text-zinc-400 text-zinc-600 max-w-2xl">
                How every repository moves from raw math and minimal implementations to hardened production code—without conflating shipped systems with planned upgrades.
              </p>
            </div>
            <Link
              href="/projects#evolution"
              className="inline-flex items-center gap-x-1.5 text-sm font-medium dark:text-primary-color text-tertiary-color hover:underline"
            >
              View Living Labs &amp; Standards <BiRightArrowAlt className="text-lg" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 gap-6 mb-6">
            {engineeringPrinciples.map((group) => (
              <div
                key={group.heading}
                className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold dark:text-primary-color text-tertiary-color mb-4">
                  {group.heading}
                </h3>
                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <div className="text-sm font-semibold dark:text-white text-zinc-900">
                        {item.title}
                      </div>
                      <div className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed mt-0.5">
                        {item.detail}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-4 grid-cols-1 gap-4">
            {masteryProtocol.map((stage) => (
              <div
                key={stage.stage}
                className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-5"
              >
                <div className="text-xs font-mono dark:text-primary-color text-tertiary-color mb-1">
                  {stage.stage}
                </div>
                <div className="font-incognito text-base font-bold mb-1.5">
                  {stage.title}
                </div>
                <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                  {stage.deliverable}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Slide>
    </main>
  );
}

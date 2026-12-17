import { Metadata } from "next";
import { BiEnvelope, BiLinkExternal, BiSolidDownload } from "react-icons/bi";
import Usage from "@/app/components/pages/Usage";
import { Slide } from "@/app/animation/Slide";
import { profile } from "@/app/data/portfolio";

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
              I&apos;m {profile.fullName}. Based in {profile.location}, building intelligent systems.
            </h1>

            <div className="space-y-5 dark:text-zinc-400 text-zinc-600 leading-relaxed text-base">
              {profile.fullBioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-xl dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200">
              <h2 className="font-incognito text-xl font-semibold mb-3 dark:text-white text-zinc-900">
                Education
              </h2>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold dark:text-zinc-200 text-zinc-800">
                  {profile.education.institution}
                </span>
                <span className="text-xs font-mono dark:text-primary-color text-tertiary-color">
                  {profile.education.period}
                </span>
              </div>
              <p className="text-sm dark:text-zinc-400 text-zinc-600 mt-1">
                {profile.education.degree} ·{" "}
                <strong className="dark:text-white text-zinc-900">
                  CGPA {profile.education.cgpa}
                </strong>
              </p>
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
                  AI/ML &amp; GenAI Systems Engineer · Backend &amp; Python/FastAPI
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
    </main>
  );
}

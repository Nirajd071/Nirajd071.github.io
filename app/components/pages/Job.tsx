import { experiences } from "@/app/data/portfolio";
import { formatDate } from "@/app/utils/date";
import { Slide } from "@/app/animation/Slide";
import RefLink from "@/app/components/shared/RefLink";

export default function Job() {
  return (
    <section className="mt-28">
      <Slide delay={0.16}>
        <div className="mb-12">
          <h2 className="font-incognito text-4xl mb-3 font-bold tracking-tight">
            Experience &amp; Education
          </h2>
          <p className="dark:text-zinc-400 text-zinc-600 max-w-2xl">
            Hands-on engineering experience and academic foundation in Artificial Intelligence &amp; Data Science.
          </p>
        </div>
      </Slide>

      <Slide delay={0.18}>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-x-12 gap-y-10">
          {experiences.map((job) => (
            <div
              key={job.id}
              className="flex items-start lg:gap-x-6 gap-x-4 max-w-2xl relative before:absolute before:bottom-0 before:top-[5rem] before:left-9 before:w-[1px] before:h-[calc(100%-70px)] dark:before:bg-zinc-800 before:bg-zinc-200"
            >
              <RefLink
                href={job.url}
                className="grid place-items-center dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 min-h-[76px] min-w-[76px] p-2 rounded-md overflow-clip relative hover:border-primary-color/60 duration-200"
              >
                <span className="font-incognito font-bold text-xl dark:text-primary-color text-tertiary-color">
                  {job.badge}
                </span>
              </RefLink>
              <div className="flex flex-col items-start">
                <h3 className="text-xl font-semibold">{job.company}</h3>
                <p className="text-sm font-medium dark:text-zinc-200 text-zinc-800 mt-0.5">
                  {job.role}
                </p>
                <time className="text-xs text-zinc-500 mt-2 tracking-widest uppercase">
                  {formatDate(job.startDate)} –{" "}
                  {job.endDate ? (
                    formatDate(job.endDate)
                  ) : (
                    <span className="dark:text-primary-color text-tertiary-color font-semibold">
                      Present (Expected May 2027)
                    </span>
                  )}
                </time>
                <p className="tracking-tight dark:text-zinc-400 text-zinc-600 my-3 text-sm leading-relaxed">
                  {job.description}
                </p>
                <ul className="space-y-1.5 text-sm dark:text-zinc-400 text-zinc-600 list-disc pl-4">
                  {job.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Slide>
    </section>
  );
}

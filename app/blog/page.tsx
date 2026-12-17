import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { BiDetail, BiSolidTime } from "react-icons/bi";
import { HiCalendar } from "react-icons/hi";
import PageHeading from "@/app/components/shared/PageHeading";
import { Slide } from "@/app/animation/Slide";
import { blogPosts } from "@/app/data/portfolio";
import { formatFullDate } from "@/app/utils/date";

export const metadata: Metadata = {
  title: "Engineering Notes",
  description:
    "Technical write-ups and architectural notes by Niraj Kumar Das on clinical RAG polarity alignment, multi-agent PLC safety, and Linux wireless engineering.",
};

export default function BlogPage() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="Engineering Notes"
        description="Architectural breakdowns, failure analyses, and empirical notes distilled from systems I built."
      />

      <Slide delay={0.1}>
        <div className="flex items-center gap-x-3 mb-8">
          <BiDetail className="dark:text-primary-color text-tertiary-color text-xl" />
          <h2 className="text-xl font-semibold tracking-tight">
            All Notes ({blogPosts.length})
          </h2>
        </div>

        <section className="flex flex-col lg:max-w-[950px] max-w-full gap-y-6 mb-12">
          {blogPosts.map((post) => (
            <article key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="flex lg:flex-row flex-col lg:items-center items-start gap-7 dark:bg-primary-bg bg-zinc-50 p-6 rounded-xl border dark:border-zinc-800 border-zinc-200 hover:dark:border-zinc-600 hover:border-zinc-300 group duration-200"
              >
                <div className="relative lg:w-[340px] lg:h-48 w-full h-52 flex-shrink-0 rounded-lg overflow-hidden border dark:border-zinc-800 border-zinc-200">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 duration-300"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded dark:bg-zinc-800 bg-white border dark:border-zinc-700 border-zinc-200 dark:text-primary-color text-tertiary-color"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight mb-3 group-hover:dark:text-primary-color group-hover:text-tertiary-color duration-200">
                    {post.title}
                  </h3>
                  <p className="dark:text-zinc-400 text-zinc-600 text-sm leading-relaxed">
                    {post.description}
                  </p>
                  <div className="flex items-center gap-x-5 mt-4 text-xs text-zinc-500">
                    <div className="flex items-center gap-x-1.5">
                      <HiCalendar />
                      <time dateTime={post.date}>{formatFullDate(post.date)}</time>
                    </div>
                    <div className="flex items-center gap-x-1.5">
                      <BiSolidTime />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </section>
      </Slide>
    </main>
  );
}

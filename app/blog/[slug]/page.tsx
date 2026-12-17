import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BiLeftArrowAlt, BiSolidTime } from "react-icons/bi";
import { HiCalendar } from "react-icons/hi";
import { blogPosts } from "@/app/data/portfolio";
import { Slide } from "@/app/animation/Slide";
import { formatFullDate } from "@/app/utils/date";

type Props = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) return { title: "Note Not Found" };

  return {
    title: post.title,
    description: post.description,
  };
}

export default function BlogPostDetail({ params }: Props) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  return (
    <main className="max-w-4xl mx-auto md:px-16 px-6">
      <Slide>
        <Link
          href="/blog"
          className="inline-flex items-center gap-x-1.5 text-sm dark:text-zinc-400 text-zinc-600 hover:dark:text-primary-color hover:text-tertiary-color mb-6"
        >
          <BiLeftArrowAlt className="text-lg" /> Back to Engineering Notes
        </Link>

        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-0.5 rounded dark:bg-primary-bg bg-zinc-100 border dark:border-zinc-800 border-zinc-200 dark:text-primary-color text-tertiary-color"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="font-incognito font-bold tracking-tight sm:text-4xl text-3xl leading-tight mb-4">
          {post.title}
        </h1>

        <div className="flex items-center gap-x-5 text-sm text-zinc-500 mb-8">
          <div className="flex items-center gap-x-1.5">
            <HiCalendar />
            <time dateTime={post.date}>{formatFullDate(post.date)}</time>
          </div>
          <div className="flex items-center gap-x-1.5">
            <BiSolidTime />
            <span>{post.readTime}</span>
          </div>
        </div>

        <div className="relative w-full aspect-[1200/630] rounded-xl overflow-hidden border dark:border-zinc-800 border-zinc-200 mb-10 bg-zinc-950">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-8 dark:text-zinc-300 text-zinc-700 leading-relaxed text-base">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-incognito text-2xl font-bold dark:text-white text-zinc-900 mb-3">
                {section.heading}
              </h2>
              <div className="space-y-4 dark:text-zinc-400 text-zinc-600">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="list-disc pl-5 mt-4 space-y-2 dark:text-zinc-400 text-zinc-600">
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </Slide>
    </main>
  );
}

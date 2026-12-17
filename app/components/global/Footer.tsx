import Link from "next/link";
import { BiLogoGithub, BiLogoLinkedinSquare, BiEnvelope } from "react-icons/bi";

export default function Footer() {
  return (
    <footer className="border-t dark:border-zinc-800 border-zinc-200 mt-32 relative">
      <div className="max-w-7xl mx-auto flex lg:flex-row flex-col items-center lg:justify-between justify-center gap-y-4 md:px-16 px-6 py-12">
        <div className="flex md:flex-row flex-col items-center gap-x-4 gap-y-2 text-sm dark:text-zinc-400 text-zinc-600">
          <span className="font-medium dark:text-white text-zinc-900">
            Niraj Kumar Das
          </span>
          <span className="hidden md:inline text-zinc-500">·</span>
          <span>Coimbatore, Tamil Nadu, India</span>
          <span className="hidden md:inline text-zinc-500">·</span>
          <div className="flex items-center gap-x-4">
            <a
              href="https://github.com/Nirajd071"
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-x-1 hover:text-primary-color duration-200"
            >
              <BiLogoGithub className="text-base" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/nirajd071/"
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-x-1 hover:text-primary-color duration-200"
            >
              <BiLogoLinkedinSquare className="text-base" /> LinkedIn
            </a>
            <a
              href="mailto:nirajd071@gmail.com"
              className="flex items-center gap-x-1 hover:text-primary-color duration-200"
            >
              <BiEnvelope className="text-base" /> Email
            </a>
          </div>
        </div>

        <div className="flex flex-col lg:items-end items-center text-center gap-y-1 text-xs text-zinc-500">
          <span>
            Built with Next.js &amp; Tailwind CSS · Inspired by{" "}
            <Link
              href="https://github.com/Evavic44/victoreke.com"
              target="_blank"
              rel="noreferrer noopener"
              className="underline hover:text-primary-color"
            >
              victoreke.com
            </Link>{" "}
            (MIT)
          </span>
          <small>
            &copy; {new Date().getFullYear()} Niraj Kumar Das ·{" "}
            <a href="/dii/" className="hover:underline">
              /dii
            </a>
          </small>
        </div>
      </div>
    </footer>
  );
}

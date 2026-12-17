import { BiLogoGithub, BiLogoLinkedinSquare, BiEnvelope } from "react-icons/bi";

export default function Footer() {
  return (
    <footer className="border-t dark:border-zinc-800 border-zinc-200 mt-32 relative">
      <div className="max-w-7xl mx-auto flex sm:flex-row flex-col items-center justify-between gap-4 md:px-16 px-6 py-10">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm dark:text-zinc-400 text-zinc-600">
          <span className="font-medium dark:text-white text-zinc-900">
            &copy; {new Date().getFullYear()} Niraj Kumar Das
          </span>
          <span className="text-zinc-500">·</span>
          <span>Coimbatore, Tamil Nadu, India</span>
        </div>

        <div className="flex items-center gap-x-5 text-sm dark:text-zinc-400 text-zinc-600">
          <a
            href="https://github.com/Nirajd071"
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-x-1.5 hover:dark:text-primary-color hover:text-tertiary-color duration-200"
          >
            <BiLogoGithub className="text-base" /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/nirajd071/"
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-x-1.5 hover:dark:text-primary-color hover:text-tertiary-color duration-200"
          >
            <BiLogoLinkedinSquare className="text-base" /> LinkedIn
          </a>
          <a
            href="mailto:nirajd071@gmail.com"
            className="flex items-center gap-x-1.5 hover:dark:text-primary-color hover:text-tertiary-color duration-200"
          >
            <BiEnvelope className="text-base" /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}

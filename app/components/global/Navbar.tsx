import Link from "next/link";
import BrandLogo from "@/app/assets/icons/BrandLogo";
import Theme from "./Theme";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const data = [
    { title: "About", href: "/about", external: false },
    { title: "Projects", href: "/projects", external: false },
    { title: "Notes", href: "/blog", external: false },
    { title: "Roadmap", href: "/roadmap", external: false },
    {
      title: "Resume",
      href: "/resume/Niraj_Kumar_Das_Resume.pdf",
      external: true,
    },
  ];

  return (
    <header className="text-sm py-6 md:px-16 px-6 border-b dark:border-zinc-800 border-zinc-200 z-30 md:mb-24 mb-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-x-3 group">
          <BrandLogo className="w-9 h-9" />
          <span className="font-incognito font-semibold text-base dark:text-white text-zinc-900 hidden sm:inline">
            Niraj Kumar Das
          </span>
        </Link>

        <nav className="md:block hidden">
          <ul className="flex items-center gap-x-8">
            {data.map((link, id) => (
              <li key={id}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-incognito dark:text-white text-zinc-600 dark:hover:text-primary-color hover:text-zinc-900 duration-300 text-base"
                  >
                    {link.title}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="font-incognito dark:text-white text-zinc-600 dark:hover:text-primary-color hover:text-zinc-900 duration-300 text-base"
                  >
                    {link.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-x-4">
          <Theme />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

"use client";
import Link from "next/link";
import { useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import {
  HiBeaker,
  HiBookmarkAlt,
  HiDocumentText,
  HiMap,
  HiOutlineX,
  HiUser,
} from "react-icons/hi";
import BrandLogo from "@/app/assets/icons/BrandLogo";

export default function MobileMenu() {
  const [navShow, setNavShow] = useState(false);
  const data = [
    { title: "About", href: "/about", icon: HiUser, external: false },
    { title: "Projects", href: "/projects", icon: HiBeaker, external: false },
    { title: "Notes", href: "/blog", icon: HiBookmarkAlt, external: false },
    { title: "Roadmap", href: "/roadmap", icon: HiMap, external: false },
    {
      title: "Resume",
      href: "/resume/Niraj_Kumar_Das_Resume.pdf",
      icon: HiDocumentText,
      external: true,
    },
  ];

  const onToggleNav = () => {
    setNavShow((status) => {
      document.body.style.overflow = status ? "auto" : "hidden";
      return !status;
    });
  };

  return (
    <>
      <button
        aria-label="Toggle Menu"
        onClick={onToggleNav}
        className="md:hidden dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-md p-2"
      >
        <RxHamburgerMenu className="text-xl" />
      </button>
      <div
        className={`md:hidden fixed left-0 top-0 z-40 h-full w-full transform duration-[500ms] ease-[cubic-bezier(0.7,0,0,1)] dark:bg-zinc-900 bg-white ${
          navShow ? "translate-x-0 rounded-none" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mt-6 px-8">
          <Link href="/" onClick={onToggleNav}>
            <BrandLogo className="w-9 h-9" />
          </Link>

          <button
            aria-label="Close Menu"
            onClick={onToggleNav}
            className={`md:hidden dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-full p-2 duration-500 ${
              !navShow ? "-rotate-[360deg]" : ""
            }`}
          >
            <HiOutlineX className="text-xl" />
          </button>
        </div>
        <nav className="flex flex-col mt-6">
          {data.map((link) =>
            link.external ? (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-x-2 font-incognito font-semibold text-lg dark:shadow-line-dark shadow-line-light p-6 group"
                onClick={onToggleNav}
              >
                <link.icon
                  className="text-zinc-500 group-hover:dark:text-white group-hover:text-zinc-800 duration-300"
                  aria-hidden="true"
                />
                {link.title}
              </a>
            ) : (
              <Link
                key={link.title}
                href={link.href}
                className="flex items-center gap-x-2 font-incognito font-semibold text-lg dark:shadow-line-dark shadow-line-light p-6 group"
                onClick={onToggleNav}
              >
                <link.icon
                  className="text-zinc-500 group-hover:dark:text-white group-hover:text-zinc-800 duration-300"
                  aria-hidden="true"
                />
                {link.title}
              </Link>
            )
          )}
        </nav>
      </div>
    </>
  );
}

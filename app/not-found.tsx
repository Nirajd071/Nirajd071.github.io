import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-24 text-center">
      <span className="text-xs font-mono uppercase tracking-widest dark:text-primary-color text-tertiary-color">
        404 · Page Not Found
      </span>
      <h1 className="font-incognito text-5xl font-bold mt-3 mb-4">
        Nothing to see here.
      </h1>
      <p className="dark:text-zinc-400 text-zinc-600 mb-8">
        The page you requested does not exist or has moved.
      </p>
      <Link
        href="/"
        className="inline-block px-5 py-2.5 rounded-lg dark:bg-secondary-color bg-tertiary-color dark:text-zinc-900 text-white font-semibold text-sm hover:opacity-90 duration-200"
      >
        Return Home
      </Link>
    </main>
  );
}

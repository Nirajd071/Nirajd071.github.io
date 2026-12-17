import Link from "next/link";
import { HTMLAttributeAnchorTarget } from "react";

export default function RefLink({
  href,
  children,
  className,
  target = "_blank",
}: {
  href: string;
  children?: React.ReactNode;
  className?: string;
  target?: HTMLAttributeAnchorTarget;
}) {
  const isExternal = href.startsWith("http://") || href.startsWith("https://");
  const isSpecial = href.startsWith("mailto:") || href.startsWith("tel:");

  if (!isExternal || isSpecial) {
    return (
      <a
        href={href}
        rel={href.startsWith("/") ? "noopener noreferrer" : undefined}
        target={href.startsWith("/") ? target : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      rel="noopener noreferrer"
      target={target}
      className={className}
    >
      {children}
    </Link>
  );
}

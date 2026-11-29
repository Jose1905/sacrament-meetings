"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinksProps = {
  isLoggedIn: boolean;
  signOutButton: ReactNode;
};

export default function NavLinks({ isLoggedIn, signOutButton }: NavLinksProps) {
  const pathname = usePathname();

  function getLinkState(href: string) {
    const isActive =
      pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

    return {
      "aria-current": isActive ? ("page" as const) : undefined,
    };
  }

  const isMeetingsActive =
    pathname === "/meetings" || pathname.startsWith("/meetings/");

  return (
    <nav
      aria-label="Main navigation"
      className="flex items-center gap-5 text-sm"
    >
      <Link
        className={`font-medium transition-colors hover:text-brand-strong`}
        href="/"
      >
        Home
      </Link>
      <Link
        className={`font-medium transition-colors hover:text-brand-strong ${isMeetingsActive ? "text-brand" : "text-muted"}`}
        href="/meetings"
        aria-current={isMeetingsActive ? "page" : undefined}
      >
        Meetings
      </Link>

      {!isLoggedIn && (
        <Link
          className="font-medium text-muted transition-colors hover:text-brand-strong"
          href="/login"
          {...getLinkState("/login")}
        >
          Log in
        </Link>
      )}

      {isLoggedIn && signOutButton}
    </nav>
  );
}
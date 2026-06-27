"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/context/FavoritesContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Explore" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { count } = useFavorites();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // On the home page the navbar overlays the cinematic hero video, so it goes
  // transparent with white, shadowed links. Every other route keeps the solid
  // light bar.
  const isHome = pathname === "/";

  return (
    <header
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-50"
          : "sticky top-0 z-50 border-b border-black/10 bg-[#f7f2ea]/85 backdrop-blur"
      }
    >
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-3 sm:px-10 lg:px-12">
        <Link
          href="/"
          className={`text-sm font-semibold uppercase tracking-[0.28em] ${
            isHome ? "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]" : ""
          }`}
        >
          Wanderlust
        </Link>
        <ul className="flex flex-wrap items-center justify-end gap-1 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition ${
                    active
                      ? `bg-black font-semibold text-white${isHome ? " shadow-md" : ""}`
                      : isHome
                        ? "text-white/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] hover:text-white"
                        : "text-black/70 hover:bg-black/5"
                  }`}
                >
                  {link.label}
                  {link.href === "/favorites" && count > 0 ? (
                    <span
                      className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-semibold ${
                        active ? "bg-white text-black" : "bg-black text-white"
                      }`}
                    >
                      {count}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

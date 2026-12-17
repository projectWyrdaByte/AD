import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import { LuMenu, LuX } from "react-icons/lu";

const links = [
  { href: "/", label: "Acasă" },
  { href: "/about", label: "Despre Noi" },
  { href: "/rezultate", label: "Rezultate" },
];

const Navbar = () => {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 640px)");
    const onResize = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open
          ? "border-line bg-ink/90 backdrop-blur-md"
          : "border-transparent"
      }`}
    >
      <nav className="shell flex h-20 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="A&D Fitness" width={72} height={72} priority />
        </Link>

        <ul className="hidden items-center gap-1 rounded-lg border border-white/10 bg-black/30 p-1 backdrop-blur sm:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`block rounded-md px-5 py-2.5 font-medium transition-colors duration-200 ${
                  pathname === href
                    ? "bg-white text-ink"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md border border-white/15 sm:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
        >
          {open ? <LuX size={22} /> : <LuMenu size={22} />}
        </button>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="h-[calc(100vh-5rem)] space-y-2 overflow-y-auto bg-ink px-4 pt-6 sm:hidden"
        >
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className={`block rounded-md px-5 py-4 font-display text-2xl font-bold uppercase ${
                  pathname === href ? "bg-surface text-accent" : "text-white"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;

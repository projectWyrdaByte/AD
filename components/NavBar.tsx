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
          ? "border-line bg-ink"
          : "border-transparent"
      }`}
    >
      <nav className="shell flex h-20 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="A&D Fitness" width={72} height={72} priority />
        </Link>

        <ul className="hidden items-center gap-2 sm:flex">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`block px-4 py-2.5 text-lg font-semibold transition-colors duration-200 ${
                  pathname === href
                    ? "bg-brand text-white"
                    : "text-white hover:bg-white hover:text-ink"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center border-2 border-white sm:hidden"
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
                className={`block px-5 py-4 font-display text-3xl uppercase leading-tight ${
                  pathname === href ? "bg-brand text-white" : "text-white"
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

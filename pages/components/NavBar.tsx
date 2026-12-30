import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { useRouter } from "next/router";
import useLanguage from "../../public/LanguageContext";
import TranslationRoToRu, { getTranslatedContent } from "./TranslateRoToRu";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const { language } = useLanguage();
  const content = getTranslatedContent(language);

  const links = [
    { href: "/", label: content.Nav1, active: router.pathname === "/" },
    {
      href: "/shop",
      label: content.Nav2,
      active: ["/shop", "/product"].includes(router.pathname),
    },
    {
      href: "/about",
      label: content.Nav3,
      active: router.pathname === "/about",
    },
    {
      href: "/contacte",
      label: content.Nav4,
      active: router.pathname === "/contacte",
    },
  ];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const linkClass = (active: boolean) =>
    `flex min-h-[48px] items-center border-b-4 px-1 text-lg transition-colors ${
      active
        ? "border-honey font-bold"
        : "border-transparent font-semibold hover:border-honey-line"
    }`;

  return (
    <header className="relative z-20 border-b border-honey-line bg-white">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold"
      >
        {content.Skip}
      </a>
      <div className="page flex items-center justify-between py-2">
        <Link href="/" className="shrink-0 rounded-lg">
          <Image
            src="/logo.png"
            alt="ApiSudex"
            width={70}
            height={65}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.active ? "page" : undefined}
              className={linkClass(link.active)}
            >
              {link.label}
            </Link>
          ))}
          <TranslationRoToRu />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <TranslationRoToRu />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? content.Menu_close : content.Menu_open}
            className="flex h-12 w-12 items-center justify-center rounded-lg"
          >
            {open ? (
              <AiOutlineClose size={26} aria-hidden="true" />
            ) : (
              <AiOutlineMenu size={26} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-honey-line bg-white shadow-lg md:hidden"
        >
          <ul className="page py-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={linkClass(link.active)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;

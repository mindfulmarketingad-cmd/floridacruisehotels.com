"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ports, portPath } from "@/content";
import { Logo } from "@/components/Logo";

const quickNav = ["", "park-and-cruise-hotels", "hotels-with-cruise-shuttle", "cruise-parking"];

function NavLinks() {
  return (
    <>
      <Link href="/">Home</Link>
      <details className="ports-menu">
        <summary>Ports</summary>
        <div className="ports-panel">
          {ports.map((port) => (
            <div key={port.slug}>
              <Link href={portPath(port)}>{port.name}</Link>
              <ul>
                {quickNav.map((slug) => {
                  const page = port.pages.find((item) => item.slug === slug);
                  if (!page) return null;
                  return (
                    <li key={slug || "overview"}>
                      <Link href={portPath(port, page)}>{page.nav}</Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </details>
      <Link href="/guides">Guides</Link>
      <Link href="/blog">Blog</Link>
      <Link href="/cruise-lines">Cruise lines</Link>
      <Link href="/about">About</Link>
    </>
  );
}

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  const closeMenus = () => {
    headerRef.current
      ?.querySelectorAll<HTMLDetailsElement>("details[open]")
      .forEach((details) => {
        details.open = false;
      });
  };

  // Close the mobile menu and the Ports dropdown whenever the route changes.
  useEffect(() => {
    closeMenus();
  }, [pathname]);

  // Close on any link click inside the header (covers clicking the current page's link).
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a")) closeMenus();
  };

  // Close open menus when clicking outside the header or pressing Escape.
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) closeMenus();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef} onClick={handleClick}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="header-bar">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary">
          <NavLinks />
        </nav>
        <details className="menu">
          <summary className="menu-button">
            <span className="menu-icon" aria-hidden="true" />
            <span className="sr-only">Menu</span>
          </summary>
          <nav className="primary-nav" aria-label="Mobile">
            <NavLinks />
          </nav>
        </details>
      </div>
    </header>
  );
}

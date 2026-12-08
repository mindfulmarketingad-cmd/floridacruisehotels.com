import Link from "next/link";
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
  return (
    <header className="site-header">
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

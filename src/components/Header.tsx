import Link from "next/link";
import { ports, portPath } from "@/content";

const quickNav = ["", "park-and-cruise-hotels", "hotels-with-cruise-shuttle", "cruise-parking"];

export function Header() {
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="header-bar">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="36" height="36">
              <rect width="48" height="48" rx="10" fill="#0b3a42" />
              <path
                d="M6 31c4.5 0 4.5-5 9-5s4.5 5 9 5 4.5-5 9-5 4.5 5 9 5"
                fill="none"
                stroke="#e7f3f2"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="24" cy="16" r="4" fill="#d7b56d" />
            </svg>
          </span>
          <span>
            <strong>Florida Cruise Hotels</strong>
            <small>The night before the ship</small>
          </span>
        </Link>
        <nav className="primary-nav" aria-label="Primary">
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
          <Link href="/cruise-lines">Cruise lines</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ports, portPath, allGuides, guidePath } from "@/content";
import { PUBLISHER } from "@/lib/config";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo variant="footer" />
          <p>
            Hotel guides for the night before a Florida cruise, published by {PUBLISHER.name} in{" "}
            {PUBLISHER.locality}, {PUBLISHER.region}.
          </p>
          <p>
            <a href={`mailto:${PUBLISHER.email}`}>{PUBLISHER.email}</a>
          </p>
        </div>
        <div>
          <h2>Ports</h2>
          <ul>
            {ports.map((port) => (
              <li key={port.slug}>
                <Link href={portPath(port)}>{port.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Guides</h2>
          <ul>
            {allGuides.map((guide) => (
              <li key={guide.slug}>
                <Link href={guidePath(guide)}>{guide.nav}</Link>
              </li>
            ))}
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/cruise-lines">Cruise lines</Link>
            </li>
            <li>
              <Link href="/credits">Photo credits</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>The site</h2>
          <ul>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms of use</Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        Terminal assignments, parking rates, and hotel shuttles change. Confirm them with the port
        and the hotel for your sailing. Hotel and tour links are affiliate links.
      </p>
    </footer>
  );
}

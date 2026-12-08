import Link from "next/link";
import type { ClusterPage, Port } from "@/content/types";
import { portPath } from "@/content";

export function PortSubnav({ port, current }: { port: Port; current: string }) {
  return (
    <nav className="subnav" aria-label={`${port.name} guides`}>
      <ul>
        {port.pages.map((page: ClusterPage) => {
          const href = portPath(port, page);
          const active = page.slug === current;
          return (
            <li key={page.slug || "overview"}>
              <Link href={href} aria-current={active ? "page" : undefined}>
                {page.nav}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

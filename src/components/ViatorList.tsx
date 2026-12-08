import { viatorUrl } from "@/lib/affiliates";
import type { ViatorPick } from "@/content/types";

export function ViatorList({ picks }: { picks?: ViatorPick[] }) {
  if (!picks || picks.length === 0) return null;
  return (
    <section className="viator-block" aria-labelledby="viator-heading">
      <div className="section-head">
        <h2 id="viator-heading">Tours and transfers</h2>
        <p>
          These Viator links are affiliate links. Book a tour for the day before you sail, with a
          return that does not collide with your boarding window.
        </p>
      </div>
      <ul className="link-cards">
        {picks.map((pick) => (
          <li key={pick.path}>
            <a href={viatorUrl(pick.path)} rel="sponsored noopener noreferrer">
              <span>{pick.label}</span>
              <small>{pick.detail}</small>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

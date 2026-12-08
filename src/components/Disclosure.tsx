import Link from "next/link";

export function Disclosure({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="disclosure disclosure-compact">
        Affiliate link. We may earn a commission if you book, at no extra cost to you. Confirm
        parking, shuttle times, and the rate with the hotel.{" "}
        <Link href="/affiliate-disclosure">Affiliate disclosure</Link>
      </p>
    );
  }

  return (
    <aside className="disclosure">
      <p>
        <strong>Affiliate disclosure.</strong> Hotel maps and booking buttons use Stay22. Tour
        links use Viator. If you book, we may earn a commission at no extra cost to you. We do
        not set hotel rates, shuttle schedules, or port parking prices. Confirm those with the
        hotel or the port before you travel.{" "}
        <Link href="/affiliate-disclosure">Read the full disclosure</Link>.
      </p>
    </aside>
  );
}

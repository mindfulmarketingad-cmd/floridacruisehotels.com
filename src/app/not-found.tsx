import Link from "next/link";

export default function NotFound() {
  return (
    <article className="prose">
      <p className="eyebrow">404</p>
      <h1>That page is not on the chart.</h1>
      <p>The port guides are linked from the home page. Terminal names change. Page addresses on this site do not.</p>
      <p>
        <Link href="/">Back to the Florida cruise hotel guides</Link>
      </p>
    </article>
  );
}

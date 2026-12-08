import Link from "next/link";

/** Official horizontal logo. File: public/brand/logo.png (920×265, transparent). */
export function Logo({ variant = "header" }: { variant?: "header" | "footer" }) {
  return (
    <Link className={variant === "footer" ? "footer-logo" : "brand"} href="/">
      <img
        src="/brand/logo.png"
        width={640}
        height={184}
        alt="Florida Cruise Hotels"
      />
    </Link>
  );
}

import Link from "next/link";
import type { Section } from "@/content/types";

/** A simple, accessible data table for comparison sections. */
export function SectionTable({ table }: { table: NonNullable<Section["table"]> }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <caption>{table.caption}</caption>
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={`${row[0]}-${index}`} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={`${row[0]}-${index}`}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Internal links use next/link; external citations open as plain links. */
export function SectionLinks({ links }: { links: NonNullable<Section["links"]> }) {
  return (
    <ul className="text-links">
      {links.map((link) =>
        link.href.startsWith("http") ? (
          <li key={link.href}>
            <a href={link.href} rel="noopener" target="_blank">
              {link.label}
            </a>
          </li>
        ) : (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ),
      )}
    </ul>
  );
}

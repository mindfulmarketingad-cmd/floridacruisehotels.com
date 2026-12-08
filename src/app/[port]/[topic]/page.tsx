import { notFound } from "next/navigation";
import { ClusterView } from "@/components/ClusterView";
import { getPortPage, ports, portPath } from "@/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return ports.flatMap((port) =>
    port.pages
      .filter((page) => page.slug)
      .map((page) => ({ port: port.slug, topic: page.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ port: string; topic: string }>;
}) {
  const { port: portSlug, topic } = await params;
  const found = getPortPage(portSlug, topic);
  if (!found) return {};
  return pageMetadata({
    title: found.page.title,
    description: found.page.description,
    path: portPath(found.port, found.page),
  });
}

export default async function PortTopicPage({
  params,
}: {
  params: Promise<{ port: string; topic: string }>;
}) {
  const { port: portSlug, topic } = await params;
  const found = getPortPage(portSlug, topic);
  if (!found) notFound();
  return <ClusterView port={found.port} page={found.page} />;
}

import { notFound } from "next/navigation";
import { ClusterView } from "@/components/ClusterView";
import { getPortPage, ports, portPath } from "@/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return ports.map((port) => ({ port: port.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ port: string }> }) {
  const { port: slug } = await params;
  const found = getPortPage(slug, "");
  if (!found) return {};
  return pageMetadata({
    title: found.page.title,
    description: found.page.description,
    path: portPath(found.port, found.page),
  });
}

export default async function PortPillarPage({ params }: { params: Promise<{ port: string }> }) {
  const { port: slug } = await params;
  const found = getPortPage(slug, "");
  if (!found) notFound();
  return <ClusterView port={found.port} page={found.page} />;
}

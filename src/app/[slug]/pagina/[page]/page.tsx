import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const p = Number(page) || 1;
  if (!cluster) return { title: "No encontrado", robots: { index: false, follow: false } };
  return {
    title: `${cluster.shortName} — Página ${p}`,
    description: `${cluster.seoDescription} (Página ${p}).`,
    alternates: { canonical: `${SITE_URL}/${cluster.id}/pagina/${p}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const pageNum = Number(page);
  if (!cluster) notFound();

  const published = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) {
    notFound();
  }

  return <ClusterHubView cluster={cluster} articles={published} page={pageNum} />;
}

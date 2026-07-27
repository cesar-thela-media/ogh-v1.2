import { redirect } from "next/navigation";
import { lots, getLot } from "@/lib/content/lots";

export function generateStaticParams() {
  return lots.map((l) => ({ slug: l.slug }));
}

/** Neighborhood detail reuses lot community content — canonical URL is /lots/[slug] */
export default async function NeighborhoodPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lot = getLot(slug);
  if (!lot) {
    redirect("/neighborhoods");
  }
  redirect(`/lots/${slug}`);
}

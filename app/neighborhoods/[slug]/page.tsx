import { lots } from "@/lib/content/lots";
import { redirect } from "next/navigation";

export function generateStaticParams() {
  return lots.map((l) => ({ slug: l.slug }));
}

/** Canonical community detail is /lots/[slug] */
export default async function NeighborhoodDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/lots/${slug}`);
}

import { Card, CardContent } from "@/components/ui/card";
import { communityImage } from "@/lib/content/media";
import type { LotCommunity } from "@/lib/content/lots";
import Link from "next/link";

/** product-category card used on /lots and /neighborhoods */
export default function CommunityCard({ lot }: { lot: LotCommunity }) {
  return (
    <Link href={`/lots/${lot.slug}`} className="group block h-full">
      <Card className="h-full overflow-hidden rounded-2xl border border-border p-0 shadow-sm transition-all group-hover:-translate-y-0.5 group-hover:shadow-lg">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={communityImage(lot.slug)}
            alt=""
            className="absolute inset-0 size-full max-h-none max-w-none object-cover object-center transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent p-4 pt-12">
            <p className="font-display text-xl text-white">{lot.shortName}</p>
            <p className="mt-0.5 text-xs text-white/75">{lot.location}</p>
          </div>
        </div>
        <CardContent className="flex flex-col gap-2 p-5">
          <p className="text-xs tracking-wide text-[var(--color-driftwood)] uppercase">
            {lot.tagline}
          </p>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {lot.description}
          </p>
          <span className="mt-2 text-sm text-primary group-hover:underline">
            Explore community →
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

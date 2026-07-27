export function generateStaticParams() {
  return [
    { slug: "airline-estate" },
    { slug: "rockport-country-club" },
  ];
}

export default async function LotPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <main className="min-h-screen pt-32 pb-24 bg-[var(--color-secondary)]">
      <div className="mx-auto max-w-4xl px-6">
        <h1 className="font-display text-5xl text-[var(--color-primary)]">
          {slug}
        </h1>
        <p className="mt-4 text-[var(--color-ink)] opacity-70">
          Content arrives Slice 3.
        </p>
      </div>
    </main>
  );
}

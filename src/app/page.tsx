import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { ResultSkeleton } from "@/components/ResultPane";
import { SearchResults } from "@/components/SearchResults";
import { SiteFooter } from "@/components/SiteFooter";
import { normalizeRegistration } from "@/lib/normalize";

type PageProps = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const registration = q ? normalizeRegistration(q) : null;
  if (!registration) {
    return {
      title: "PlaneWise",
      description:
        "Recherchez un avion par immatriculation et consultez sa fiche sur planewise.io.",
    };
  }
  return {
    title: registration,
    description: `Fiche de l’avion ${registration} — type, âge, photo de la cellule. PlaneWise · planewise.io`,
    alternates: { canonical: `/?q=${encodeURIComponent(registration)}` },
    openGraph: {
      title: `${registration} · PlaneWise`,
      url: `https://planewise.io/?q=${encodeURIComponent(registration)}`,
    },
  };
}

export default async function Home({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  return (
    <div className="page">
      <header>
        <Link href="/" className="wordmark">
          PlaneWise
        </Link>
      </header>

      <SearchForm defaultValue={query} />

      {query ? (
        <Suspense fallback={<ResultSkeleton />}>
          <SearchResults query={query} />
        </Suspense>
      ) : (
        <p className="lede">
          Entrez une immatriculation pour afficher la fiche de l’avion et, quand
          elle existe, une photo de cette cellule.
        </p>
      )}

      <SiteFooter />
    </div>
  );
}

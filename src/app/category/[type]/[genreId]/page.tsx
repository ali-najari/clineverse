import { Suspense } from "react";
import { notFound } from "next/navigation";

import AppLayout from "@/shared/components/app-layout";
import CategoryMediaPageModule from "@/modules/category-media-page";

import { MediaType } from "@/modules/category-page/models";

interface PageProps {
  params: Promise<{
    type: string;
    genreId: string;
  }>;
}

const CategoryMediaPage = async ({ params }: PageProps) => {
  const { type, genreId: rawGenreId } = await params;

  if (type !== "movies" && type !== "tv-shows") {
    notFound();
  }

  const genreId = Number(rawGenreId);

  if (!Number.isSafeInteger(genreId) || genreId <= 0) {
    notFound();
  }

  const mediaType: MediaType = type;

  return (
    <Suspense fallback={null}>
      <AppLayout>
        <CategoryMediaPageModule
          key={`${mediaType}-${genreId}`}
          mediaType={mediaType}
          genreId={genreId}
        />
      </AppLayout>
    </Suspense>
  );
};

export default CategoryMediaPage;

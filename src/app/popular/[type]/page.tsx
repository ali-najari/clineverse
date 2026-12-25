import { notFound } from "next/navigation";

import AppLayout from "@/shared/components/app-layout";

import PopularMediaPageModule from "@/modules/popular-media-page";
import type { PopularMediaType } from "@/modules/popular-media-page/models";

interface PopularMediaPageProps {
  params: Promise<{
    type: string;
  }>;
}

const PopularMediaPage = async ({ params }: PopularMediaPageProps) => {
  const { type } = await params;

  const mediaTypeMap: Record<string, PopularMediaType> = {
    movies: "movie",
    tv: "tv",
  };

  const mediaType = mediaTypeMap[type];

  if (!mediaType) {
    notFound();
  }

  return (
    <AppLayout>
      <PopularMediaPageModule mediaType={mediaType} />
    </AppLayout>
  );
};

export default PopularMediaPage;

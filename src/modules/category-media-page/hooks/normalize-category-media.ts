import { getImageUrl } from "@/utils/helpers/poster-path";
import { MEDIA_DETAILS_SEGMENT } from "@/modules/category-page/constants";
import { MediaType } from "@/modules/category-page/models";

import { CategoryMediaItem, NormalizedCategoryMedia } from "../models";

const normalizeCategoryMedia = (
  media: CategoryMediaItem,
  mediaType: MediaType,
): NormalizedCategoryMedia => {
  const title = "title" in media ? media.title : media.name;

  const date =
    "release_date" in media ? media.release_date : media.first_air_date;

  return {
    id: media.id,
    href: `/media/${MEDIA_DETAILS_SEGMENT[mediaType]}/${media.id}`,
    poster: getImageUrl(media.poster_path),
    title,
    rate: media.vote_average,
    date,
  };
};

export default normalizeCategoryMedia;

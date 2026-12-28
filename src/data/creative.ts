// Add only Kay's own cleared photographs and films.
// Each collection displays up to six photographs and any selected films;
// album links point to a public Lightroom album (or another approved gallery).
export type CreativePhoto = { src: string; alt: string; caption: string };
export type CreativeFilm = { src: string; poster?: string; caption: string; captionsSrc?: string };
export type CreativeCollection = {
  id: string;
  title: string;
  location: string;
  date: string;
  description?: string;
  photos: CreativePhoto[];
  films?: CreativeFilm[];
  coverIndex?: number;
  album?: { url: string; label: string };
};
export const creativeCollections: CreativeCollection[] = [];

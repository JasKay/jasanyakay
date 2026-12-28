// Publish only Kay's own images and films cleared for public display.
// Each public collection displays up to ten selected photographs and any approved films.
// Private photographs must stay on the authenticated gallery provider, never in this repo.
export type CreativeCategory = "conferences" | "celebrations" | "portraits" | "community" | "street";
export type CreativePhoto = { src: string; alt: string; caption: string };
export type CreativeFilm = { src: string; poster?: string; caption: string; captionsSrc?: string };
export type CreativeCollection = {
  id: string;
  title: string;
  category: CreativeCategory;
  location: string;
  date: string;
  description?: string;
  photos: CreativePhoto[];
  films?: CreativeFilm[];
  coverIndex?: number;
  album?: { url: string; label: string };
};
export const creativeCollections: CreativeCollection[] = [];

// Public-safe names and links to actual password-protected galleries only.
// Do not store access passwords, download PINs or any private files here.
export type ClientGallery = { id: string; title: string; date: string; url: string };
export const clientGalleries: ClientGallery[] = [];

// Add only Kay's own cleared photographs and films.
// Each collection displays up to six photographs and any selected films;
// album links point to a public Lightroom album (or another approved gallery).
export const creativeCategories = [
  { id: "conferences", label: "Conferences & Corporate", description: "Speakers, networking, business events and conference highlights." },
  { id: "celebrations", label: "Parties & Celebrations", description: "Birthdays, weddings and social gatherings." },
  { id: "portraits", label: "Portraits", description: "Professional headshots and personal portraits." },
  { id: "community", label: "Community & Culture", description: "Church events, festivals and cultural gatherings." },
  { id: "street", label: "Street & Lifestyle", description: "Everyday life, city photography and creative shoots." },
] as const;
export type CreativeCategory = typeof creativeCategories[number]["id"];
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

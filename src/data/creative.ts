import { speakingLinks } from "./speaking";

export type CreativePhoto = { src: string; alt: string; caption: string };
export type CreativeCollection = {
  id: string;
  title: string;
  category: "Events & conferences" | "People & portraits" | "Places & everyday life" | "Films & motion";
  location: string;
  date: string;
  role: string;
  description: string;
  photos: CreativePhoto[];
  coverIndex?: number;
  album?: { url: string; label: string };
};

// Original work only: publish a curated set of up to six approved images,
// plus an optional public Lightroom album link. Keep event archive imagery separate.
export const creativeCollections: CreativeCollection[] = [];

export const eventArchive: CreativeCollection[] = [
  {
    id: "jesus-alive",
    title: "Jesus Alive Conference",
    category: "Events & conferences",
    location: "London, UK",
    date: "October 2026",
    role: "Speaker · Event archive",
    description: "A gathering of university communities for conversations around faith and fellowship.",
    photos: [
      { src: "/images/speaking/jesus-alive-01.jpg", alt: "Panelists in conversation on stage at Jesus Alive Conference", caption: "The panel in conversation" },
      { src: "/images/speaking/jesus-alive-02.jpg", alt: "A speaker addressing the audience during the Jesus Alive Conference panel", caption: "From the panel" },
    ],
    album: { url: speakingLinks.jesusAlivePhotos, label: "View the event's published photos" },
  },
  {
    id: "black-founders",
    title: "Black Founders in I-Corps",
    category: "Events & conferences",
    location: "Baltimore, USA",
    date: "February 2024",
    role: "Event host / emcee · Event archive",
    description: "Founders and regional innovation partners came together at Morgan State University.",
    coverIndex: 1,
    photos: [
      { src: "/images/speaking/black-founders-host.webp", alt: "Kay hosting Black Founders in I-Corps at a microphone and lectern", caption: "Hosting the programme" },
      { src: "/images/speaking/black-founders-group.webp", alt: "Founders, event guests and organisers gathered for a group photograph", caption: "The Black Founders community" },
      { src: "/images/speaking/black-founders-networking.webp", alt: "Founders speaking with an event guest during networking", caption: "Between sessions" },
      { src: "/images/speaking/black-founders-conversation.webp", alt: "Founders in conversation with an event guest", caption: "A conversation with founders" },
    ],
    album: { url: speakingLinks.nsf, label: "Read the event report" },
  },
  {
    id: "level-up",
    title: "Level Up",
    category: "Events & conferences",
    location: "Baltimore, USA",
    date: "2023",
    role: "Workshop speaker · Event archive",
    description: "Making career opportunities and the next steps in student life more accessible.",
    photos: [
      { src: "/images/speaking/level-up.jpeg", alt: "Kay speaking to students with a microphone at the Level Up event", caption: "Career-readiness workshops at Morgan State University" },
    ],
    album: { url: speakingLinks.instagram, label: "See moments from the event" },
  },
];

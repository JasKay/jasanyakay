import { useState } from "react";
import { ArrowUpRight, ArrowDown, Camera, Film, SlidersHorizontal, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { siteLinks } from "@/data/projects";
import { creativeCollections, eventArchive, type CreativeCollection } from "@/data/creative";
import "./photography.css";

const enquiry = `mailto:${siteLinks.email}?subject=${encodeURIComponent("Photography and film enquiry")}&body=${encodeURIComponent("Hi Kay,\n\nEvent or project:\nDate and location:\nPhotography, video or editing:\nWhat we would like to capture:\n\nThanks,\n")}`;

const categories = ["Events & conferences", "People & portraits", "Places & everyday life", "Films & motion"] as const;
const services = [
  { number: "01", icon: Camera, title: "Event photography", copy: "Candid conversations, speaker portraits, audience moments and the details that give an event its character." },
  { number: "02", icon: Film, title: "Videography", copy: "Short event highlights, speaker clips and behind-the-scenes footage for organisers, brands and their communities." },
  { number: "03", icon: SlidersHorizontal, title: "Photo & video editing", copy: "Careful image selection, colour correction and clean edits for websites, social media and event recaps." },
];

function CollectionCard({ collection, archive = false }: { collection: CreativeCollection; archive?: boolean }) {
  const [active, setActive] = useState(collection.coverIndex ?? 0);
  const photos = collection.photos.slice(0, 6);
  const cover = photos[collection.coverIndex ?? 0] ?? photos[0];
  if (!cover) return null;
  const move = (direction: number) => setActive((index) => (index + direction + photos.length) % photos.length);
  const selected = photos[active] ?? cover;
  return (
    <article className="creative-collection-card">
      <Dialog onOpenChange={(open) => { if (open) setActive(collection.coverIndex ?? 0); }}>
        <DialogTrigger asChild>
          <button className="creative-cover" type="button" aria-label={`View ${collection.title} collection, ${photos.length} photographs`}>
            <img src={cover.src} alt={cover.alt} loading="lazy" />
            <span className="creative-cover-label"><Images size={14} aria-hidden="true" /> {String(photos.length).padStart(2, "0")} {photos.length === 1 ? "image" : "images"}</span>
          </button>
        </DialogTrigger>
        <DialogContent className="creative-lightbox" onKeyDown={(event) => {
          if (photos.length > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
          <DialogTitle>{collection.title}</DialogTitle>
          <DialogDescription>{collection.location} · {collection.date} · {collection.role}</DialogDescription>
          <div className="creative-lightbox-image">
            <img src={selected.src} alt={selected.alt} />
            {photos.length > 1 && <>
              <button className="creative-gallery-nav prev" type="button" aria-label="Previous photograph" onClick={() => move(-1)}><ChevronLeft /></button>
              <button className="creative-gallery-nav next" type="button" aria-label="Next photograph" onClick={() => move(1)}><ChevronRight /></button>
            </>}
          </div>
          <div className="creative-caption" aria-live="polite"><span>{selected.caption}</span><span>{active + 1} / {photos.length}</span></div>
          {photos.length > 1 && <div className="creative-thumbnails">{photos.map((photo, index) => (
            <button key={photo.src} type="button" aria-label={`View image ${index + 1}: ${photo.caption}`} aria-pressed={index === active} onClick={() => setActive(index)}><img src={photo.src} alt="" loading="lazy" /></button>
          ))}</div>}
          {archive && <p className="creative-source-credit">Event archive imagery; not presented as my photography.</p>}
          {collection.album && <a href={collection.album.url} className="text-link" target="_blank" rel="noopener noreferrer">{collection.album.label} <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </DialogContent>
      </Dialog>
      <div className="creative-collection-meta"><span>{collection.location}</span><span>{collection.date}</span></div>
      <h3>{collection.title}</h3>
      <p className="creative-role">{collection.role}</p>
      <p className="creative-description">{collection.description}</p>
      {collection.album && <a href={collection.album.url} className="creative-source text-link" target="_blank" rel="noopener noreferrer">{collection.album.label} <ArrowUpRight size={13} aria-hidden="true" /></a>}
    </article>
  );
}

export default function Photography() {
  return (
    <Layout>
      <div className="photo-page">
        <header className="photo-intro">
          <div className="photo-intro-copy">
            <div className="photo-kicker"><p className="eyebrow">Creative · Visual journal</p><span>London, UK</span></div>
            <h1>People. Places.<br /><em>Moments.</em></h1>
            <p>A visual record of the rooms I’ve been in, the people I’ve met and the stories I want to tell. I’m building a creative practice through photography, film and editing, alongside my work in technology.</p>
            <div className="photo-actions">
              <a href="#event-journal" className="primary-link">Explore the journal <ArrowDown size={15} aria-hidden="true" /></a>
              <a href={enquiry} className="text-link">Discuss your event <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="creative-hero">
            <img src="/images/speaking/black-founders-networking.webp" alt="Founders and guests in conversation at Black Founders in I-Corps" fetchPriority="high" />
            <figcaption><span>From the room · Black Founders in I-Corps</span><span>Baltimore, 2024 · Event archive</span></figcaption>
          </figure>
        </header>

        <nav className="creative-index" aria-label="Creative page sections">
          <a href="#event-journal">Rooms I've been in <span>01</span></a>
          <a href="#collections">Behind the lens <span>02</span></a>
          <a href="#creative-services">Work with me <span>03</span></a>
        </nav>

        <section id="event-journal" className="creative-journal" aria-labelledby="journal-heading">
          <div className="section-title-line"><h2 id="journal-heading" className="eyebrow">01 / Event journal</h2><span>London · Baltimore</span></div>
          <div className="creative-section-intro"><h2>Rooms I’ve<br /><em>been in.</em></h2><p>Moments from conferences, workshops and community gatherings I’ve attended, hosted or spoken at. These images are from my existing event archive, not a claim of photographic authorship.</p></div>
          <div className="creative-card-grid">{eventArchive.map(collection => <CollectionCard key={collection.id} collection={collection} archive />)}</div>
          <div className="creative-journal-footer"><a href="/speaking" className="text-link">More speaking &amp; mentoring <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </section>

        <section id="collections" className="creative-collections" aria-labelledby="collections-heading">
          <div className="section-title-line"><h2 id="collections-heading" className="eyebrow">02 / Behind the lens</h2><span>Original photography &amp; film</span></div>
          <div className="creative-section-intro"><h2>Through <em>my lens.</em></h2><p>Selected work, organised by subject and story. A small edit from each shoot, with a link to the wider album where available.</p></div>
          {creativeCollections.length > 0 ? (
            <div className="creative-card-grid">{creativeCollections.map(collection => <CollectionCard key={collection.id} collection={collection} />)}</div>
          ) : (
            <div className="creative-coming-soon"><p>New original collections will appear here as I build the archive.</p><ul>{categories.map((category, index) => <li key={category}><span>{String(index + 1).padStart(2,"0")}</span>{category}</li>)}</ul></div>
          )}
        </section>

        <section id="creative-services" aria-labelledby="creative-services-heading" className="photo-services">
          <div className="section-title-line"><h2 id="creative-services-heading" className="eyebrow">03 / Work with me</h2><span>Photography · Film · Editing</span></div>
          <div className="photo-service-grid">
            {services.map(({ number, icon: Icon, title, copy }) => (
              <article key={number}>
                <div className="photo-service-top"><span>{number}</span><Icon size={22} strokeWidth={1.3} aria-hidden="true" /></div>
                <h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="creative-enquiry"><div><p className="eyebrow">London, UK</p><h2>Let’s make something<br /><em>worth remembering.</em></h2><p>I’m open to portfolio-building collaborations and future projects at events and conferences.</p></div><a href={enquiry} className="primary-link">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </section>
      </div>
    </Layout>
  );
}

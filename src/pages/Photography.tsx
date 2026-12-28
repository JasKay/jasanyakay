import { useState } from "react";
import { ArrowUpRight, ArrowDown, Camera, Film, ChevronLeft, ChevronRight, Images, Play, LockKeyhole } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { siteLinks } from "@/data/projects";
import { creativeCollections, clientGalleries, type CreativeCollection } from "@/data/creative";
import "./photography.css";

const enquiry = `mailto:${siteLinks.email}?subject=${encodeURIComponent("Corporate event photography and film enquiry")}&body=${encodeURIComponent("Hi Kay,\n\nEvent or project:\nDate and location:\nPhotography, video or editing:\nWhat we would like to capture:\n\nThanks,\n")}`;

const galleryEnquiry = `mailto:${siteLinks.email}?subject=${encodeURIComponent("Private client gallery access")}&body=${encodeURIComponent("Hi Kay,\n\nCould you help me access the gallery for the following event?\nEvent name:\nEvent date:\n\nThanks,\n")}`;

const corporateServices = [
  ["Conferences", "Keynotes, panel discussions and the audience experience."],
  ["Awards evenings", "Ceremony highlights, winners and celebrations."],
  ["Networking events", "Candid conversations, introductions and professional connections."],
  ["Exhibitions & trade shows", "Exhibition stands, demonstrations and the energy of the floor."],
  ["Product launches", "Launch moments, branding, speakers and guest reactions."],
  ["Corporate hospitality", "Receptions, dinners, venues and memorable guest experiences."],
  ["PR events", "Press calls, openings and brand activations."],
] as const;

function CollectionCard({ collection }: { collection: CreativeCollection }) {
  const photos = collection.photos.slice(0, 10);
  const films = collection.films ?? [];
  const media = [...photos.map(photo => ({ ...photo, kind: "photo" as const })), ...films.map(film => ({ ...film, kind: "film" as const }))];
  const coverIndex = Math.min(Math.max(0, collection.coverIndex ?? 0), Math.max(0, photos.length - 1));
  const [active, setActive] = useState(coverIndex);
  const cover = media[coverIndex];
  if (!cover) return null;
  const selected = media[active] ?? cover;
  const move = (direction: number) => setActive(index => (index + direction + media.length) % media.length);
  const count = [photos.length ? `${photos.length} photo${photos.length === 1 ? "" : "s"}` : "", films.length ? `${films.length} film${films.length === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ");
  return (
    <article className="creative-collection-card">
      <Dialog onOpenChange={open => { if (open) setActive(coverIndex); }}>
        <DialogTrigger asChild>
          <button className="creative-cover" type="button" aria-label={`View ${collection.title}: ${count}`}>
            {cover.kind === "photo" ? <img src={cover.src} alt={cover.alt} loading="lazy" /> : cover.poster ? <img src={cover.poster} alt={cover.caption} loading="lazy" /> : <span className="creative-film-poster"><Play size={36} strokeWidth={1.3} aria-hidden="true" /></span>}
            <span className="creative-cover-label">{photos.length ? <Images size={14} aria-hidden="true" /> : <Film size={14} aria-hidden="true" />} {count}</span>
          </button>
        </DialogTrigger>
        <DialogContent className="creative-lightbox" onKeyDown={event => {
          if ((event.target as HTMLElement).tagName !== "VIDEO" && media.length > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
          <DialogTitle>{collection.title}</DialogTitle>
          <DialogDescription>{collection.location} · {collection.date}</DialogDescription>
          <div className="creative-lightbox-image">
            {selected.kind === "photo" ? <img src={selected.src} alt={selected.alt} /> : <video key={selected.src} src={selected.src} poster={selected.poster} controls playsInline preload="metadata" aria-label={selected.caption}>{selected.captionsSrc && <track kind="captions" src={selected.captionsSrc} srcLang="en" label="English" default />}Your browser does not support video playback.</video>}
            {media.length > 1 && <>
              <button className="creative-gallery-nav prev" type="button" aria-label="Previous media item" onClick={() => move(-1)}><ChevronLeft /></button>
              <button className="creative-gallery-nav next" type="button" aria-label="Next media item" onClick={() => move(1)}><ChevronRight /></button>
            </>}
          </div>
          <div className="creative-caption" aria-live="polite"><span>{selected.caption}</span><span>{active + 1} / {media.length}</span></div>
          {media.length > 1 && <div className="creative-thumbnails">{media.map((item, index) => (
            <button key={item.src} type="button" aria-label={`View ${item.kind === "film" ? "film" : "photo"} ${index + 1}: ${item.caption}`} aria-pressed={index === active} onClick={() => setActive(index)}>{item.kind === "photo" ? <img src={item.src} alt="" loading="lazy" /> : item.poster ? <img src={item.poster} alt="" loading="lazy" /> : <span className="creative-film-thumbnail"><Play size={16} aria-hidden="true" /></span>}</button>
          ))}</div>}
          {collection.album && <a href={collection.album.url} className="text-link" target="_blank" rel="noopener noreferrer">{collection.album.label} <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </DialogContent>
      </Dialog>
      <div className="creative-collection-meta"><span>{collection.location}</span><span>{collection.date}</span></div>
      <h3>{collection.title}</h3>
      {collection.description && <p className="creative-description">{collection.description}</p>}
      {collection.album && <a href={collection.album.url} className="creative-source text-link" target="_blank" rel="noopener noreferrer">{collection.album.label} <ArrowUpRight size={13} aria-hidden="true" /></a>}
    </article>
  );
}

export default function Photography() {
  const visible = creativeCollections.filter(collection => collection.category === "conferences" && (collection.photos.length > 0 || (collection.films?.length ?? 0) > 0));
  return (
    <Layout>
      <div className="photo-page">
        <header className="photo-intro creative-original-intro">
          <div className="photo-intro-copy">
            <div className="photo-kicker"><p className="eyebrow">Photography &amp; film</p><span>London, UK</span></div>
            <h1>Conferences &amp;<br /><em>corporate events.</em></h1>
            <p>Photography and short films for conferences, corporate events and professional gatherings in London. From keynote speakers and candid networking to the atmosphere of a room, I focus on the moments that tell the story of your event.</p>
            <div className="photo-actions">
              <a href="#collections" className="primary-link">View selected work <ArrowDown size={15} aria-hidden="true" /></a>
              <a href={enquiry} className="text-link">Discuss your event <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href="#client-galleries" className="text-link">Client galleries <LockKeyhole size={14} aria-hidden="true" /></a>
            </div>
          </div>
        </header>
        <section className="creative-specialisms" aria-labelledby="corporate-specialisms-heading">
          <div className="section-title-line"><h2 id="corporate-specialisms-heading" className="eyebrow">What I cover</h2><span>Conferences &amp; corporate</span></div>
          <div className="creative-specialism-grid">{corporateServices.map(([title, description], index) => <article key={title}><span className="creative-specialism-number">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
        </section>
        <section id="collections" className="creative-collections" aria-labelledby="collections-heading">
          <div className="section-title-line"><h2 id="collections-heading" className="eyebrow">Selected work</h2><span>Photography · Film</span></div>
          <div className="creative-results" aria-live="polite">
            {visible.length > 0 ? <div className="creative-card-grid">{visible.map(collection => <CollectionCard key={collection.id} collection={collection} />)}</div> : <div className="creative-empty-archive">
              <div><p className="eyebrow">The collection</p><h2>In the making.</h2><p>Selected photographs and films from conferences and corporate events will be published here as collections are ready.</p></div>
              <div className="creative-empty-formats"><span><Camera size={24} strokeWidth={1.2} aria-hidden="true" /> Photography</span><span><Film size={24} strokeWidth={1.2} aria-hidden="true" /> Films</span></div>
            </div>}
          </div>
        </section>
        <section id="client-galleries" className="creative-client-galleries" aria-labelledby="client-galleries-heading">
          <div className="section-title-line"><h2 id="client-galleries-heading" className="eyebrow">Client galleries</h2><span><LockKeyhole size={13} aria-hidden="true" /> Private access</span></div>
          <div className="creative-client-intro">
            <div><h3>Your event, <em>your collection.</em></h3><p>Full event collections are delivered privately to clients. When your gallery is ready, use the link and password shared with you to view and download your photographs.</p></div>
            <a className="text-link" href={galleryEnquiry}>Request gallery access <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          {clientGalleries.length > 0 && <div className="creative-client-list">{clientGalleries.map(gallery => <a href={gallery.url} key={gallery.id} target="_blank" rel="noopener noreferrer"><LockKeyhole size={18} strokeWidth={1.5} aria-hidden="true" /><div><h4>{gallery.title}</h4><span>{gallery.date}</span></div><ArrowUpRight size={16} aria-hidden="true" /></a>)}</div>}
        </section>
        <aside className="creative-enquiry">
          <div><p className="eyebrow">Conferences &amp; corporate</p><h2>Let’s capture<br /><em>your next event.</em></h2><p>Open to photography, short event films and editing collaborations in London.</p></div>
          <a href={enquiry} className="primary-link">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></a>
        </aside>
      </div>
    </Layout>
  );
}

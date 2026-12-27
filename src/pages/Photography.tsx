import { ArrowUpRight, ArrowDown, Aperture, Camera, Film, SlidersHorizontal } from "lucide-react";
import { Layout } from "@/components/Layout";
import { siteLinks } from "@/data/projects";
import "./photography.css";

const enquiry = `mailto:${siteLinks.email}?subject=${encodeURIComponent("Photography and film enquiry")}&body=${encodeURIComponent("Hi Kay,\n\nEvent or project:\nDate and location:\nPhotography, video or editing:\nWhat we would like to capture:\n\nThanks,\n")}`;

const services = [
  { number: "01", icon: Camera, title: "Event photography", copy: "Candid conversations, speaker portraits, audience moments and the details that give an event its character." },
  { number: "02", icon: Film, title: "Videography", copy: "Short event highlights, speaker clips and behind-the-scenes footage for organisers, brands and their communities." },
  { number: "03", icon: SlidersHorizontal, title: "Photo & video editing", copy: "Careful image selection, colour correction and clean edits designed for websites, social media and event recaps." },
];

export default function Photography() {
  return (
    <Layout>
      <div className="photo-page">
        <header className="photo-intro">
          <div className="photo-intro-copy">
            <div className="photo-kicker"><p className="eyebrow">Creative · Photography &amp; film</p><span>London, UK</span></div>
            <h1>Capture the moment.<br /><em>Keep the story.</em></h1>
            <p>I’m Kay. I’m building a creative practice around documenting people, ideas and experiences. From conferences and founder gatherings to community events, I want to capture what makes a room worth remembering.</p>
            <div className="photo-actions">
              <a href={enquiry} className="primary-link">Discuss your event <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href="#creative-services" className="text-link">What I can help with <ArrowDown size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="photo-viewfinder" aria-hidden="true">
            <div className="photo-viewfinder-top"><span>FIELD NOTES / 001</span><span>STILL · MOTION</span></div>
            <div className="photo-frame">
              <span className="photo-frame-corner tl" /><span className="photo-frame-corner tr" />
              <span className="photo-frame-corner bl" /><span className="photo-frame-corner br" />
              <Aperture size={110} strokeWidth={0.7} />
              <p>Look closer.</p>
            </div>
            <div className="photo-viewfinder-bottom"><span>PEOPLE / PLACES / MOMENTS</span><span>UK · 2026</span></div>
          </div>
        </header>

        <section id="creative-services" aria-labelledby="creative-services-heading" className="photo-services">
          <div className="section-title-line"><h2 id="creative-services-heading" className="eyebrow">What I do</h2><span>Three ways to tell the story</span></div>
          <div className="photo-service-grid">
            {services.map(({ number, icon: Icon, title, copy }) => (
              <article key={number}>
                <div className="photo-service-top"><span>{number}</span><Icon size={22} strokeWidth={1.3} aria-hidden="true" /></div>
                <h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="photo-archive" aria-labelledby="archive-heading">
          <div className="section-title-line"><h2 id="archive-heading" className="eyebrow">The visual archive</h2><span>Photography · Video · Editing</span></div>
          <div className="photo-archive-content">
            <div><p className="eyebrow">A growing body of work</p><h2>A collection<br /><em>in the making.</em></h2></div>
            <div><p>This is where I’ll share selected photographs, event films and editing projects as the collection develops. Each piece will have its own story, with images published only where permission has been agreed.</p><p>I’m open to a small number of portfolio-building collaborations at London events and conferences, as well as enquiries about future projects.</p><a href={enquiry} className="text-link">Let's make something together <ArrowUpRight size={15} aria-hidden="true" /></a></div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

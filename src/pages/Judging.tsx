import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";

type JudgingEngagement = {
  organization: string;
  title: string;
  period?: string;
  description?: string;
  href?: string;
  link?: string;
  status?: "Completed service" | "Upcoming";
};

const engagements: JudgingEngagement[] = [
  {
    organization: "Business Intelligence Group",
    title: "Awards judge",
    period: "Judge profile",
    description: "Listed on the organisation’s judging panel, drawing on my experience across product and data. The public profile documents the judge listing and awards judged.",
    href: "https://www.bintelligence.com/judge/oluwakayode-jasanya",
    link: "View my judge profile",
    status: "Completed service",
  },
  {
    organization: "DECA Inc.",
    title: "School-based Enterprise evaluator",
    period: "2025",
    description: "Evaluated student-run school-based enterprises, bringing a practical product and business perspective to student work.",
    href: "https://www.deca.org/sbe",
    link: "Explore DECA’s SBE programme",
    status: "Completed service",
  },
  {
    organization: "BBC 500 Words",
    title: "Creative writing competition judge",
    description: "Reviewed original stories by children aged 5–11 for the BBC’s UK-wide writing competition, which celebrates imagination, originality and storytelling in 500 words or fewer.",
    href: "https://www.bbc.co.uk/500wordscompetition/judge/submissions/public-judging/20246",
    link: "View the BBC judging page",
    status: "Completed service",
  },
  {
    organization: "HBCUvc Lab Fund",
    title: "Venture evaluator",
    description: "The Lab Fund gave venture capital trainees hands-on investing experience and provided funding to Black founders without taking equity. I evaluated early-stage companies and helped select ventures for funding.",
    href: "https://www.hbcu.vc/about",
    link: "About HBCUvc’s Lab Fund",
    status: "Completed service",
  },
  {
    organization: "Space Center Houston",
    title: "Conrad Challenge judge",
    description: "The Conrad Challenge, presented by Equinor, is a global competition in which students develop and pitch solutions to real-world problems through STEM and entrepreneurship.",
    href: "https://conrad.spacecenter.org/",
    link: "Explore the Conrad Challenge",
  },
  {
    organization: "STEM Racing UK",
    title: "Competition judge",
    period: "Upcoming · February 2027",
    description: "Looking forward to judging student teams as they bring engineering, design and enterprise together through STEM Racing.",
    href: "https://www.stemracing.co.uk/",
    link: "About STEM Racing UK",
    status: "Upcoming",
  },
  {
    organization: "International Greenwich Olympiad (IGO)",
    title: "Judge",
    period: "Upcoming · May 2027",
    status: "Upcoming",
  },
];

export default function Judging() {
  return <Layout>
    <header className="judging-intro">
      <p className="eyebrow">Judging / Evaluation & service</p>
      <h1>Thoughtful work.<br /><em>Thoughtful review.</em></h1>
      <div className="judging-intro-bottom">
        <p>I enjoy helping people develop ideas and take their work further. As a judge and evaluator, I bring a product, data and systems perspective to student enterprise, startup funding, innovation and research.</p>
        <a href="/extraordinaire/judging" className="text-link">Explore my judging archive <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </header>

    <nav className="speaking-section-nav" aria-label="Judging page sections">
      <a href="#engagements">Judging engagements <span>{String(engagements.length).padStart(2, "0")}</span></a>
      <a href="#peer-review">Academic peer review</a>
    </nav>

    <section id="engagements" aria-labelledby="judging-engagements-heading">
      <div className="section-title-line"><h2 id="judging-engagements-heading" className="eyebrow">Selected judging engagements</h2></div>
      <div className="judging-engagements">
        {engagements.map((engagement, index) => <article className="judging-engagement" key={engagement.organization}>
          <div className="judging-engagement-meta"><span>0{index + 1}</span>{engagement.period && <span>{engagement.period}</span>}</div>
          <div>
            <p className="eyebrow">{engagement.organization}</p>
            <h3>{engagement.title}</h3>
            {engagement.description && <p className="judging-description">{engagement.description}</p>}
            <div className="judging-engagement-footer">{engagement.status && <span className={engagement.status === "Upcoming" ? "judging-status upcoming" : "judging-status"}>{engagement.status}</span>}{engagement.href && engagement.link && <a href={engagement.href} target="_blank" rel="noopener noreferrer" className="text-link">{engagement.link}<ArrowUpRight size={14} aria-hidden="true" /></a>}</div>
          </div>
        </article>)}
      </div>
    </section>

    <section id="peer-review" className="judging-peer-review" aria-labelledby="judging-review-heading">
      <div><p className="eyebrow">Academic service</p><h2 id="judging-review-heading">Reviewing ideas<br /><em>with care.</em></h2></div>
      <div>
        <p className="eyebrow">PREreview · Discover Sustainability</p>
        <h3>Independent, considered feedback.</h3>
        <p>My peer-review work includes structured open reviews of preprints through PREreview and completed journal review assignments for Discover Sustainability. These experiences extend the same care I bring to evaluating student and business ideas.</p>
        <p className="judging-review-record">8 PREreview assessments · 7 distinct preprints · 2025<br />3 completed journal review assignments · 2026</p>
        <div className="judging-review-links"><a href="https://pub.orcid.org/v3.0/0009-0005-5732-799X/peer-reviews" target="_blank" rel="noopener noreferrer" className="text-link">View public review records<ArrowUpRight size={14} aria-hidden="true" /></a><Link to="/research#peer-review" className="text-link">Read about peer review in Research<ArrowUpRight size={14} aria-hidden="true" /></Link></div>
      </div>
    </section>
  </Layout>;
}

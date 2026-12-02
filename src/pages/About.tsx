import { Layout } from "@/components/Layout";
import { speakingLinks } from "@/data/speaking";

const programmes = [
  {
    title: "NSF I-Corps",
    detail: "Regional I-Corps and I-Corps Next participant · 2023",
    links: [{ label: "University of Maryland event report", url: speakingLinks.nsf }],
  },
  {
    title: "Honda Campus All-Star Challenge",
    detail: "Represented Morgan State University · 2016–2019",
    links: [
      { label: "HCASC tournament coverage", url: "https://blog.hcasc.com/2018/04/10/daily-buzz-tuesday-april-10/" },
      { label: "The MSU Spokesman", url: "https://themsuspokesman.com/6929/news/campus-news/morgan-state-in-the-honda-campus-all-star-challenge/" },
    ],
  },
  {
    title: "University Innovation Fellow",
    detail: "Morgan State University · 2017",
    links: [
      { label: "Morgan State announcement", url: "https://www.morgan.edu/news/four-morgan-state-students-named-as-university-innovation-fellows" },
      { label: "UIF fellow profile", url: "https://uif.wiki.utwente.nl/index.php?title=Fellow:Oluwakayode_Jasanya" },
    ],
  },
  {
    title: "Harvard Innovation Labs and AWS NextGen Fellow",
    detail: "Inaugural NextGen Accelerator cohort with Abbey VC · 2023",
    links: [
      { label: "Harvard cohort announcement", url: "https://innovationlabs.harvard.edu/articles/25-black-led-startups-selected-for-inaugural-nextgen-accelerator-program" },
      { label: "NextGen reflections", url: "https://innovationlabs.harvard.edu/articles/nextgen-2023-reflections" },
    ],
  },
  {
    title: "HBCUvc Venture Capital Fellow",
    detail: "Fifth fellowship cohort · 2021",
    links: [
      { label: "HBCUvc cohort announcement", url: "https://medium.com/hbcu-to-startup/hbcuvc-welcomes-its-fifth-and-largest-class-of-venture-capital-fellows-5cade19616ff" },
    ],
  },
  {
    title: "HopStart New Venture Challenge",
    detail: "General Ventures II winner with Dwell · 2023",
    links: [
      { label: "Johns Hopkins competition results", url: "https://hub.jhu.edu/2023/05/16/hopstart-new-venture-challenge/" },
      { label: "About HopStart", url: "https://engineering.jhu.edu/cle/hopstart/" },
    ],
  },
  {
    title: "WeSolv Case Challenge",
    detail: "Winner, Marketing and Communications Strategy Case Challenge · 2022",
    links: [
      { label: "WeSolv winners announcement", url: "https://medium.com/wesolv/meet-the-winners-of-wesolvs-latest-case-challenge-7b3c0f02bfa0" },
    ],
  },
  {
    title: "KeyBank Case Competition",
    detail: "Fourth place · 2022",
    links: [
      { label: "Fisher College of Business competition coverage", url: "https://fisher.osu.edu/news/a-continuing-commitment-diversity-equity-and-inclusion-programs" },
    ],
  },
  {
    title: "NBMBAA Scale Up Pitch Challenge",
    detail: "Finalist, Collegiate Edition · 2022",
    links: [
      { label: "Watch the pitch competition", url: "https://www.youtube.com/watch?v=LfoIaKotry4&t=1102s" },
    ],
  },
];

const capabilities = [
  {
    title: "Product Strategy",
    items: [
      "Problem framing and product definition",
      "Roadmapping and prioritization",
      "Positioning and product narrative",
    ],
  },
  {
    title: "Data & Analytics",
    items: [
      "Metric design and instrumentation",
      "SQL, Python, and analytics engineering",
      "Geospatial analysis and visualization",
    ],
  },
  {
    title: "Product Discovery",
    items: [
      "User research and stakeholder interviews",
      "Decision-flow and UX design",
      "Experimentation and validation",
    ],
  },
  {
    title: "Execution & Delivery",
    items: [
      "Working with engineering and design",
      "Shipping in regulated and public-sector contexts",
      "Process and workflow redesign",
    ],
  },
  {
    title: "Leadership & Influence",
    items: [
      "Cross-agency and cross-functional alignment",
      "Executive communication",
      "Mentoring and teaching",
    ],
  },
  {
    title: "AI & Emerging Tech",
    items: [
      "Applied AI and NLP for low-resource languages",
      "ML-assisted detection and forecasting",
      "AI-enabled product workflows",
    ],
  },
];

const tools = [
  "SQL",
  "Python",
  "Power BI",
  "ArcGIS",
  "Grafana",
  "APEX",
  "Figma",
  "Airtable",
  "Quarto",
  "Hugging Face",
  "Excel & Automation",
  "Product Analytics",
];

const About = () => {
  return (
    <Layout>
      <header className="page-intro"><p className="eyebrow">The person behind the products</p><h1>Curiosity is<br /><em>the common thread.</em></h1><p>Engineer by training. Product thinker by practice. A builder who likes understanding why.</p></header>

      <div className="space-y-6 text-sm leading-relaxed max-w-[600px] mb-16">
        <p>
          I'm a product leader who builds systems that improve how people and
          institutions make decisions. My path ran from engineering to data to
          product, and each step added a layer: how systems are built, how
          evidence is produced, and how both turn into products people actually
          use.
        </p>
        <p>
          I started in electrical engineering and enterprise technology, working
          on infrastructure and monitoring systems at Morgan Stanley and
          dashboards at Oracle. That taught me how large systems fail and how
          much of product work is really about clarity under constraint.
        </p>
        <p>
          Data became the next layer. At the City of Baltimore I owned analytics
          and data products across environmental justice, performance
          management, and city services — work that touched 153 cities, 7,600+
          households, and 15+ agencies. Impact came from redesigning how
          decisions were made, not just from reporting on them.
        </p>
        <p>
          Today I work as a product leader across fintech, civic systems, and
          applied AI, building products like Bracket, QuantLens, and Ede. My
          work sits at the intersection of civic systems, product, fintech,
          data, AI, NLP, and language — a builder focused on where these
          domains converge.
        </p>
        <p>
          Alongside product work, I teach economics and professional
          communication, mentor students across HBCUs and youth programs, and
          publish research on urban systems, energy access, and fintech.
        </p>
      </div>

      <section className="mb-14">
        <h2 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-6">
          Capabilities
        </h2>
        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
          {capabilities.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold mb-2">{group.title}</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
          Tools
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-1 text-sm text-foreground">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
          Education
        </h2>
        <ul className="space-y-2 text-sm">
          <li>
            <span className="font-bold">Johns Hopkins University</span>
            <span className="text-muted-foreground">
              {" "}
              — M.S. Engineering Management
            </span>
          </li>
          <li>
            <span className="font-bold">Morgan State University</span>
            <span className="text-muted-foreground"> — MBA</span>
          </li>
          <li>
            <span className="font-bold">Morgan State University</span>
            <span className="text-muted-foreground">
              {" "}
              — B.S. Electrical Engineering
            </span>
          </li>
        </ul>
      </section>

      <section className="mb-14" aria-labelledby="programmes-heading">
        <h2 id="programmes-heading" className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-6">
          Fellowships & Competitions
        </h2>
        <div className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
          {programmes.map((programme) => (
            <div key={programme.title} className="text-sm">
              <h3 className="font-bold">{programme.title}</h3>
              <p className="mt-1 text-muted-foreground">{programme.detail}</p>
              <ul className="mt-2 space-y-1">
                {programme.links.map((link) => (
                  <li key={link.url}>
                    <a className="underline underline-offset-4" href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
          Languages
        </h2>
        <ul className="space-y-1 text-sm text-foreground">
          <li>English — Native</li>
          <li>French — Conversational</li>
          <li>Spanish — Limited</li>
          <li>Yoruba — Native</li>
        </ul>
      </section>
    </Layout>
  );
};

export default About;

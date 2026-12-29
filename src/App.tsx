import { lazy, Suspense, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const OrbitalScene = lazy(() => import("./OrbitalScene"));

gsap.registerPlugin(ScrollTrigger);
import { ArrowDownRight, ArrowUpRight, Github, Menu, X } from "lucide-react";

const projects = [
  { number: "01", name: "Teacher AI Assistant", type: "EDTECH · AI", description: "An AI-powered daily workspace for teachers, spanning lesson preparation, classroom practice, assessment, and improvement.", tags: ["React / Vite", "Node / Express", "PostgreSQL"], status: "IN DEVELOPMENT", accent: "blue", details: "The documented MVP scope includes authentication, teacher profiles, classes, AI lesson generation, worksheets, quizzes, homework, answer keys, a content library, PDF export, and basic analytics. The repository describes a React/Vite frontend, Node/Express API, Prisma data layer, PostgreSQL, and a server-side AI provider abstraction.", repoUrl: "https://github.com/kotekarpraveen/teacher-ai-assistant" },
  { number: "02", name: "Conversio", type: "SAAS · CONVERSATIONAL AI", description: "A multi-tenant conversational platform exploring how businesses and customers connect.", tags: ["MERN", "SaaS", "Integrations"], status: "PRODUCT CONCEPT", accent: "coral", details: "A product concept in the portfolio. A public repository and independently verifiable implementation details have not yet been confirmed." , repoUrl: "" },
  { number: "03", name: "Marvelverse", type: "CREATIVE TECHNOLOGY", description: "An interactive 3D cinematic Marvel multiverse explorer for discovering universes, characters, films, and timeline experiences.", tags: ["React", "Three.js", "GSAP", "Gemini API"], status: "IN DEVELOPMENT", accent: "violet", details: "The public repository describes an interactive 3D multiverse discovery platform with universe, character, and film exploration plus five timeline experiences. Its build includes strict artwork validation, relationship-graph and post-credit-scene tests, catalogue-integrity checks, TypeScript validation, and a Vite production build. Chronology and catalogue accuracy remain a separate research and audit concern.", repoUrl: "https://github.com/kotekarpraveen/MarvelUniverse" },
  { number: "04", name: "AI Comic Studio", type: "GENERATIVE MEDIA", description: "An AI-first comic creation experience focused on page-by-page visual storytelling.", tags: ["AI", "Creative tools", "UX"], status: "CONCEPT", accent: "lime", details: "An early product concept. Detailed feature claims, technical architecture, and a public project link are intentionally withheld until verified.", repoUrl: "" },
];

const capabilities = ["Full-stack product engineering", "AI-powered experiences", "Frontend architecture", "Creative development", "Rapid prototyping", "Product thinking"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const projectTabs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleProjectKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % projects.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + projects.length) % projects.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = projects.length - 1;
    else return;
    event.preventDefault();
    setActiveProject(next);
    projectTabs.current[next]?.focus();
  };

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".section-heading, .about-content, .capability").forEach((item) => {
        gsap.fromTo(item, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power2.out", scrollTrigger: { trigger: item, start: "top 88%", once: true } });
      });
      gsap.fromTo(".hero-copy", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.12 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Praveen Kotekar home">PK<span>®</span></a>
        <span className="topbar-note">INDEPENDENT DEVELOPER <i /> INDIA</span>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="availability" href="#contact"><span /> Available for select projects</a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-meta"><span>PORTFOLIO / 2026</span><span>BUILDING WHAT'S NEXT <b>↘</b></span></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> ENGINEER · CREATOR · PROBLEM SOLVER</p>
          <h1>Ideas into<br /><em>digital</em> worlds<span className="period">.</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">I’m Praveen — I design and build thoughtful digital products, AI-powered tools, and experiences that make technology feel a little more human.</p>
            <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight /></a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Suspense fallback={null}><OrbitalScene /></Suspense>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="monolith"><div className="monolith-face" /><div className="monolith-cut" /><div className="monolith-glow" /></div>
          <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
          <div className="art-label label-top">FIG. 001 / FORM STUDY</div><div className="art-label label-bottom">STRUCTURE IN MOTION — 01</div>
        </div>
        <div className="hero-index"><span>SCROLL TO EXPLORE</span><span>01 — 06</span></div>
      </section>

      <section className="intro-strip">
        <p>NOT JUST WEBSITES.</p><p>NOT JUST CODE.</p><p><span>✳</span> DIGITAL EXPERIENCES WITH INTENTION.</p>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading"><div><p className="eyebrow">01 / SELECTED WORLDS</p><h2>Things I’m<br /><em>bringing to life.</em></h2></div><p className="section-aside">A collection of experiments, products, and ideas at the intersection of engineering and imagination.</p></div>
        <div className="project-layout">
          <div className="project-list" role="tablist" aria-label="Selected projects">
            {projects.map((project, index) => <button ref={(node) => { projectTabs.current[index] = node; }} className={activeProject === index ? "project-tab active" : "project-tab"} key={project.number} onClick={() => setActiveProject(index)} onKeyDown={(event) => handleProjectKeys(event, index)} role="tab" id={`project-tab-${project.number}`} tabIndex={activeProject === index ? 0 : -1} aria-selected={activeProject === index} aria-controls="project-detail"><span className="project-number">{project.number}</span><span className="project-name">{project.name}</span><ArrowUpRight className="project-arrow" /></button>)}
          </div>
          <article key={projects[activeProject].number} className={"project-detail " + projects[activeProject].accent} id="project-detail" role="tabpanel" aria-labelledby={`project-tab-${projects[activeProject].number}`} tabIndex={0}>
            <div className="project-visual" aria-hidden="true"><div className="visual-orbit" /><div className="visual-core"><span>{projects[activeProject].number}</span></div><div className="visual-line line-a" /><div className="visual-line line-b" /><span className="visual-coordinate">PK / 0{activeProject + 1}</span></div>
            <div className="project-info"><div className="project-info-top"><span>{projects[activeProject].type}</span><span>{projects[activeProject].status}</span></div><h3>{projects[activeProject].name}</h3><p>{projects[activeProject].description}</p><div className="tag-row">{projects[activeProject].tags.map(tag => <span key={tag}>{tag}</span>)}</div><p className="project-detail-copy">{projects[activeProject].details}</p>{projects[activeProject].repoUrl && <a className="project-source-link" href={projects[activeProject].repoUrl} target="_blank" rel="noreferrer">Explore repository <ArrowUpRight /></a>}</div>
          </article>
        </div>
        <p className="content-note">Project descriptions and statuses are intentionally presented as current working summaries; detailed case studies will be added after individual project facts and links are verified.</p>
      </section>

      <section className="capabilities section-pad">
        <div className="section-heading"><div><p className="eyebrow">02 / THE TOOLKIT</p><h2>Curiosity is<br /><em>the engine.</em></h2></div><p className="section-aside">I enjoy moving between the big picture and the smallest detail — from product direction to the code that brings it to life.</p></div>
        <div className="capability-grid">{capabilities.map((item, i) => <div className="capability" key={item}><span>0{i + 1}</span><p>{item}</p><ArrowUpRight /></div>)}</div>
      </section>

      <section className="about-section section-pad" id="about">
        <p className="eyebrow">03 / A LITTLE ABOUT ME</p><div className="about-content"><h2>Part engineer.<br />Part <em>explorer.</em><br />Always a builder.</h2><div className="about-copy"><p>I’m interested in the space where technology, design, and real-world problems meet. My work spans web applications, AI-assisted products, and creative experiments.</p><p>I value clear thinking, useful details, and building things that earn their place in someone’s day.</p><span className="about-signature">PRAVEEN KOTEKAR <i>✳</i></span></div></div>
      </section>

      <footer className="contact-section section-pad" id="contact">
        <p className="eyebrow">04 / HAVE SOMETHING IN MIND?</p><h2>Let’s make<br /><em>it matter.</em></h2>
        <a className="contact-link" href="https://github.com/kotekarpraveen" target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight /></a>
        <div className="footer-bottom"><span>© 2026 PRAVEEN KOTEKAR</span><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><div className="socials"><a href="https://github.com/kotekarpraveen" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a></div></div>
      </footer>
    </main>
  );
}

export default App;
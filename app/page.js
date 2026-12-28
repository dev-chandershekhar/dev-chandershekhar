import CarbonCalculator from '../components/CarbonCalculator';
import CopyEmail from '../components/CopyEmail';
import { email, links, projects, skills } from './data';

export default function Home() {
  return (
    <>
      <header className="wrap top">
        <a href="#main" className="name">Chander Shekhar</a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#hire">Hire me</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main" className="wrap">
        <section className="hero">
          <div>
            <img className="photo" src="/chander.jpg" alt="Chander Shekhar" width="112" height="112" />
            <h1>Hi, I’m Chander. I build websites that feel quick and easy to use.</h1>
            <svg className="scribble" viewBox="0 0 400 24" aria-hidden="true">
              <path pathLength="1" d="M4 16C70 6 150 5 214 11s118 8 182-4M60 21c60-6 150-7 230-2" />
            </svg>
            <p className="lead">I’m a full stack developer in Jalandhar, Punjab. For over four years I’ve been building web applications with React, Next.js and Node.js at ClearDigital, working remotely.</p>
            <p><a className="button" href={`mailto:${email}`}>Email me</a> <a href="/Chander-Shekhar-Resume.pdf" download>Download my resume</a></p>
          </div>
          <CarbonCalculator />
        </section>

        <section id="work">
          <h2>Things I’ve worked on</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.name}>
                <h3>{p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.name}</a> : p.name}</h3>
                <div>
                  <p>{p.text}</p>
                  <p className="tech">{p.tech}</p>
                </div>
                {p.note && <span className="hand">{p.note}</span>}
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="split">
          <div>
            <h2>How I work</h2>
            <p>I like the unglamorous parts that people notice anyway: pages that load fast, forms that work with a keyboard, and content that editors can change without calling a developer.</p>
            <p>At ClearDigital I’ve improved application performance by 20–35% through refactoring, lazy loading and server-side rendering.</p>
            <p>I hold an M.Voc. in Software Development from GNDU, Jalandhar (2023).</p>
          </div>
          <dl>
            {skills.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </section>

        <section id="hire">
          <h2>Hire me as your developer</h2>
          <p>I’m available to help agencies with their client work. I can also join your own team as a developer, or take on a single project.</p>
          <ul className="offers">
            <li><strong>Front-end builds</strong>React, Next.js and Tailwind CSS, from your Figma or Zeplin designs.</li>
            <li><strong>CMS websites</strong>Headless or traditional builds with Drupal and Contentful.</li>
            <li><strong>Calculators and tools</strong>ROI and TCO calculators for your clients’ sites.</li>
            <li><strong>Speed and SEO fixes</strong>Performance, accessibility and search improvements on existing sites.</li>
          </ul>
          <a className="button" href={`mailto:${email}?subject=Hiring%20enquiry`}>Email me about hiring</a>
        </section>

        <section id="contact" className="contact">
          <h2>Have something that needs building?</h2>
          <p>Tell me about it. A few lines is plenty.</p>
          <p className="address"><a href={`mailto:${email}`}>{email}</a></p>
          <CopyEmail email={email} />
          <p>{Object.entries(links).map(([k, v]) => (<a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>))}</p>
        </section>
      </main>
    </>
  );
}

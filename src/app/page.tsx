import Image from "next/image";
import { PORTFOLIO_CONTENT } from "@/content";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Projects } from "@/components/Projects";
import { SocialLinks } from "@/components/SocialLinks";

export default function Home() {
  const { person, hero, learning } = PORTFOLIO_CONTENT;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <main id="main">
        <section className="hero" id="top">
          <div className="container">
            <div className="hero-panel">
              <header className="panel-header" aria-label="Header">
                <a className="brand" href="#top" aria-label="Homepage">
                  <span className="brand-script">{hero.brand || "Portfolio"}</span>
                </a>

                <nav className="panel-nav" aria-label="Primary">
                  <a className="nav-link is-active" href="#top">
                    About
                  </a>
                  <a className="nav-link" href="#projects">
                    Portfolio
                  </a>
                  <a className="nav-link" href="#contact">
                    Contact
                  </a>
                </nav>

                <div className="panel-actions">
                  <ThemeToggle />
                  <a className="button button-outline" href={person.resumeUrl || "#"} target="_blank" rel="noopener">
                    Get Started
                  </a>
                </div>
              </header>

              <div className="hero-inner">
                <div className="hero-copy">
                  <p className="hero-kicker">{hero.eyebrow}</p>
                  <h1 className="hero-title">{person.heroName || person.name}</h1>
                  <p className="hero-subtitle">{hero.statement}</p>

                  <div className="social-block" aria-label="Find me on">
                    <p className="social-label">Find me on</p>
                    <SocialLinks links={person.links} />
                  </div>

                  <div className="hero-cta">
                    <a className="button" href={`mailto:${person.email}`}>
                      Hire Me
                    </a>
                    <a className="button button-ghost" href="#projects">
                      Portfolio
                    </a>
                  </div>

                  <dl className="meta meta-inline" aria-label="Quick info">
                    <div>
                      <dt>Role</dt>
                      <dd>{person.role}</dd>
                    </div>
                    <div>
                      <dt>Location</dt>
                      <dd>{person.location}</dd>
                    </div>
                    <div>
                      <dt>Email</dt>
                      <dd>{person.email}</dd>
                    </div>
                  </dl>
                </div>

                <div className="hero-media" aria-label="Portrait">
                  <Image
                    className="hero-portrait"
                    src={person.portraitUrl || "/assets/img/portrait.svg"}
                    alt={person.portraitAlt || `${person.name} portrait`}
                    width={900}
                    height={1100}
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Projects />

        <section className="section" id="learning">
          <div className="container">
            <header className="section-header">
              <h2>Currently Learning</h2>
              <p>The Growth Tab — signals curiosity and momentum.</p>
            </header>

            <div className="learning">
              <div className="panel">
                <h3>Right now</h3>
                <ul className="list">
                  {learning.now.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="panel">
                <h3>Next up</h3>
                <ul className="list">
                  {learning.next.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <header className="section-header">
              <h2>Contact</h2>
              <p>Open to opportunities, collaboration, and feedback.</p>
            </header>

            <div className="contact">
              <div className="panel">
                <h3>Message</h3>
                <p>
                  The fastest way to reach me is email. <a href={`mailto:${person.email}`}>{person.email}</a>
                </p>
              </div>

              <div className="panel">
                <h3>Location &amp; availability</h3>
                <p>{person.availability}</p>
                <p className="muted">{person.timezone ? `Timezone: ${person.timezone}` : ""}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            {person.name} · {new Date().getFullYear()}
          </p>
          <p className="muted">Built with Next.js + CSS. No UI framework required.</p>
        </div>
      </footer>
    </>
  );
}

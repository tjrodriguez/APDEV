import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_CONTENT } from "@/content";
import { SocialLinks } from "@/components/SocialLinks";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  const { person, hero, learning } = PORTFOLIO_CONTENT;

  return (
    <>
      <main id="main">
        <section className="hero">
          <div className="container">
            <div className="hero-panel">
              <SiteHeader active="about" brand={hero.brand} />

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
                    <Link className="button button-ghost" href="/portfolio">
                      Portfolio
                    </Link>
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
                  <div className="portrait-frame">
                    <Image
                      className="hero-portrait"
                      src={person.portraitUrl || "/assets/img/portrait.svg"}
                      alt={person.portraitAlt || `${person.name} portrait`}
                      width={900}
                      height={1100}
                      sizes="(min-width: 860px) 420px, 92vw"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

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

import Link from "next/link";
import { PORTFOLIO_CONTENT } from "@/content";
import { SiteHeader } from "@/components/SiteHeader";

export default function ContactPage() {
  const { person, hero } = PORTFOLIO_CONTENT;

  return (
    <>
      <main id="main">
        <section className="hero">
          <div className="container">
            <div className="hero-panel">
              <SiteHeader active="contact" brand={hero.brand} resumeUrl={person.resumeUrl} />

              <div className="hero-inner">
                <div className="hero-copy">
                  <p className="hero-kicker">Contact</p>
                  <h1 className="hero-title">Let’s Build Something</h1>
                  <p className="hero-subtitle">
                    Open to opportunities, collaboration, and feedback. Email is the fastest way to reach me.
                  </p>

                  <div className="hero-cta">
                    <a className="button" href={`mailto:${person.email}`}>
                      Email Me
                    </a>
                    <Link className="button button-ghost" href="/portfolio">
                      Portfolio
                    </Link>
                  </div>

                  <dl className="meta meta-inline" aria-label="Quick contact info">
                    <div>
                      <dt>Email</dt>
                      <dd>{person.email}</dd>
                    </div>
                    <div>
                      <dt>Location</dt>
                      <dd>{person.location}</dd>
                    </div>
                    <div>
                      <dt>Timezone</dt>
                      <dd>{person.timezone || ""}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <header className="section-header">
              <h2>Reach out</h2>
              <p>Here are the best ways to connect.</p>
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

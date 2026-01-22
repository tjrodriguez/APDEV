import Link from "next/link";
import { PORTFOLIO_CONTENT } from "@/content";
import { Projects } from "@/components/Projects";
import { SiteHeader } from "@/components/SiteHeader";

export default function PortfolioPage() {
  const { person, hero } = PORTFOLIO_CONTENT;

  return (
    <>
      <main id="main">
        <section className="hero">
          <div className="container">
            <div className="hero-panel">
              <SiteHeader active="portfolio" brand={hero.brand} resumeUrl={person.resumeUrl} />

              <div className="hero-inner">
                <div className="hero-copy">
                  <p className="hero-kicker">Portfolio</p>
                  <h1 className="hero-title">Selected Work</h1>
                  <p className="hero-subtitle">
                    A few projects that show what I know, what I learned, and what I’m aiming for.
                  </p>

                  <div className="hero-cta">
                    <Link className="button button-ghost" href="/">
                      About
                    </Link>
                    <Link className="button" href="/contact">
                      Contact
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Projects />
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

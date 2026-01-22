import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

type ActivePage = "about" | "portfolio" | "contact";

type SiteHeaderProps = {
  active: ActivePage;
  brand?: string;
};

export function SiteHeader({ active, brand }: SiteHeaderProps) {
  return (
    <header className="panel-header" aria-label="Header">
      <Link className="brand" href="/" aria-label="Homepage">
        <span className="brand-script">{brand || "Portfolio"}</span>
      </Link>

      <nav className="panel-nav" aria-label="Primary">
        <Link className={`nav-link ${active === "about" ? "is-active" : ""}`} href="/">
          About
        </Link>
        <Link className={`nav-link ${active === "portfolio" ? "is-active" : ""}`} href="/portfolio">
          Portfolio
        </Link>
        <Link className={`nav-link ${active === "contact" ? "is-active" : ""}`} href="/contact">
          Contact
        </Link>
      </nav>

      <div className="panel-actions">
        <ThemeToggle />
      </div>
    </header>
  );
}

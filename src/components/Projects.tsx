"use client";

import { useMemo, useState } from "react";
import { PORTFOLIO_CONTENT, type ProjectCategory } from "@/content";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const projects = PORTFOLIO_CONTENT.projects;

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter, projects]);

  const filters: Filter[] = ["All", "Know", "Learned", "Aspirational"];

  return (
    <section className="section" id="projects">
      <div className="container">
        <header className="section-header">
          <h2>The Big Three</h2>
          <p>
            Three projects that show growth: one shows what I know, one shows what I learned, and one shows what I’m
            aspiring to do.
          </p>
        </header>

        <div className="filters" role="tablist" aria-label="Project categories">
          {filters.map((f) => (
            <button
              key={f}
              className={`chip ${filter === f ? "is-active" : ""}`}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === "All"
                ? "All"
                : f === "Know"
                  ? "What I Know"
                  : f === "Learned"
                    ? "What I Learned"
                    : "Aspirational"}
            </button>
          ))}
        </div>

        <div className="grid" aria-live="polite">
          {filtered.map((p) => (
            <article className="card" key={p.id}>
              <div className="card-header">
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.tagline}</p>
                </div>
                <span className="badge">{p.category}</span>
              </div>

              <p>{p.description}</p>

              <div className="tagrow" aria-label="Tech stack">
                {p.stack.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              {(p.links?.demo && p.links.demo !== "#") || (p.links?.code && p.links.code !== "#") ? (
                <div className="card-actions">
                  {p.links?.demo && p.links.demo !== "#" ? (
                    <a href={p.links.demo} target="_blank" rel="noopener">
                      Live
                    </a>
                  ) : null}
                  {p.links?.code && p.links.code !== "#" ? (
                    <a href={p.links.code} target="_blank" rel="noopener">
                      Code
                    </a>
                  ) : null}
                </div>
              ) : null}
            </article>
          ))}

          {!filtered.length ? <p className="muted">No projects match that category.</p> : null}
        </div>
      </div>
    </section>
  );
}

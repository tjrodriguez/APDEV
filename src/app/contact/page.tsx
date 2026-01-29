"use client";

import Link from "next/link";
import { PORTFOLIO_CONTENT } from "@/content";
import { SiteHeader } from "@/components/SiteHeader";
import { useState } from "react";

export default function ContactPage() {
  const { person, hero } = PORTFOLIO_CONTENT;
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");
    
    try {
      const response = await fetch("https://formspree.io/f/xzdgddkg", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent! I'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => {
          setShowForm(false);
          setStatus("");
        }, 2000);
      } else {
        setStatus("Failed to send. Please try again.");
        setTimeout(() => setStatus(""), 3000);
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("Failed to send. Please try again.");
      setTimeout(() => setStatus(""), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <main id="main">
        <section className="hero">
          <div className="container">
            <div className="hero-panel">
              <SiteHeader active="contact" brand={hero.brand} />

              <div className="hero-inner">
                <div className="hero-copy">
                  <p className="hero-kicker">Contact</p>
                  <h1 className="hero-title">Let’s Build Something</h1>
                  <p className="hero-subtitle">
                    Open to opportunities, collaboration, and feedback. Email is the fastest way to reach me.
                  </p>

                  <div className="hero-cta">
                    {!showForm ? (
                      <>
                        <button className="button" onClick={() => setShowForm(true)}>
                          Email Me
                        </button>
                        <Link className="button button-ghost" href="/portfolio">
                          Portfolio
                        </Link>
                      </>
                    ) : (
                      <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "500px" }}>
                        <div style={{ marginBottom: "1rem" }}>
                          <label htmlFor="name" style={{ display: "block", marginBottom: "0.5rem" }}>
                            Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{
                              width: "100%",
                              padding: "0.75rem",
                              borderRadius: "0.375rem",
                              border: "1px solid var(--color-text-muted)",
                              fontSize: "1rem",
                            }}
                          />
                        </div>

                        <div style={{ marginBottom: "1rem" }}>
                          <label htmlFor="email" style={{ display: "block", marginBottom: "0.5rem" }}>
                            Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{
                              width: "100%",
                              padding: "0.75rem",
                              borderRadius: "0.375rem",
                              border: "1px solid var(--color-text-muted)",
                              fontSize: "1rem",
                            }}
                          />
                        </div>

                        <div style={{ marginBottom: "1rem" }}>
                          <label htmlFor="message" style={{ display: "block", marginBottom: "0.5rem" }}>
                            Message
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            style={{
                              width: "100%",
                              padding: "0.75rem",
                              borderRadius: "0.375rem",
                              border: "1px solid var(--color-text-muted)",
                              fontSize: "1rem",
                              resize: "vertical",
                            }}
                          />
                        </div>

                        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                          <button type="submit" className="button" disabled={!!status}>
                            {status || "Send Message"}
                          </button>
                          <button
                            type="button"
                            className="button button-ghost"
                            onClick={() => setShowForm(false)}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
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

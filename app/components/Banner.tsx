const focusAreas = ["Node.js & Express", "REST API design", "JWT auth", "PostgreSQL", "Redis caching", "Docker"];

export default function Banner() {
  return (
    <section id="top" aria-labelledby="intro-heading" className="hero">
      <div aria-hidden="true" className="hero-grid" />
      <div className="site-shell hero-copy">
        <p className="status-pill">
          <span aria-hidden="true" className="status-dot" />
          Associate Software Developer at Terragrit
        </p>
        <h1 id="intro-heading" className="hero-title">
          Bhuwan <span>Suthar</span>
        </h1>
        <p className="hero-summary">
          Backend software developer. I build APIs with Node.js and Express, design PostgreSQL schemas, and work on authentication, caching, and system integrations.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="site-button site-button-primary" href="#projects">
            Explore projects <span aria-hidden="true">↘</span>
          </a>
          <a className="site-button site-button-secondary" href="#contact">Get in touch</a>
        </div>
        <ul aria-label="Focus areas" className="hero-focus">
          {focusAreas.map((area) => <li key={area}>{area}</li>)}
        </ul>
        <p className="hero-location">
          <span aria-hidden="true">◎</span> Based in Udaipur, Rajasthan
        </p>
      </div>
    </section>
  );
}

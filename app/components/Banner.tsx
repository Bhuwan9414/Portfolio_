export default function Banner() {
  return (
    <section aria-labelledby="intro-heading" className="hero">
      <div className="site-shell hero-copy">
        <p className="eyebrow">Backend software developer</p>
        <h1 id="intro-heading" className="hero-title">
          Bhuwan <span>Suthar</span>
        </h1>
        <p className="hero-summary">
          I build APIs with Node.js and Express, design PostgreSQL schemas, and work on authentication, caching, and workflow automation.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="site-button site-button-primary" href="#projects">
            Explore projects <span aria-hidden="true">↘</span>
          </a>
          <a className="site-button site-button-secondary" href="#contact">Get in touch</a>
        </div>
        <p className="hero-location">Based in Udaipur, Rajasthan</p>
      </div>
    </section>
  );
}

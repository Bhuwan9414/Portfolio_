export default function Experience() {
  return (
    <section id="experience" className="site-shell section-space">
      <div className="section-intro" data-reveal>
        <p className="section-kicker">02 / Experience</p>
        <h2 className="section-heading">Work experience</h2>
      </div>
      <article className="experience-panel" data-reveal>
        <div className="experience-meta">
          <p className="eyebrow">Terragrit</p>
          <p className="flex items-center gap-2"><span aria-hidden="true" className="status-dot" />August 2025 – Present</p>
          <p>Udaipur</p>
        </div>
        <div className="experience-copy">
          <h3 className="text-2xl font-semibold tracking-tight">Associate Software Developer</h3>
          <p className="mt-3 text-violet-100">
            Backend development with Node.js and JavaScript, building the services and integrations behind internal business processes.
          </p>
          <ul className="detail-list mt-5">
            <li>Build and maintain backend services in Node.js and Express that automate business processes and handle data between internal systems.</li>
            <li>Integrate internal systems and third-party services through REST APIs, covering request handling, data transformation, validation, and error handling.</li>
            <li>Investigate production issues end to end, find root causes, and improve the reliability and performance of backend services.</li>
            <li>Work with cross-functional teams to turn requirements into technical designs and contribute to technical planning.</li>
          </ul>
          <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
            {["Node.js", "Express", "JavaScript", "REST APIs", "System integration", "Debugging"].map((item) => (
              <li className="skill-tag" key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}

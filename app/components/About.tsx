const skills = [
  { name: "Languages", items: ["JavaScript", "SQL", "C++"] },
  { name: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT", "bcrypt", "Zod"] },
  { name: "Databases and caching", items: ["PostgreSQL", "MongoDB", "Redis"] },
  { name: "Frontend", items: ["React.js", "HTML", "CSS", "Tailwind CSS"] },
  { name: "DevOps and tools", items: ["Docker", "Kubernetes fundamentals", "Git", "GitHub", "Linux", "Ubuntu", "Postman", "VS Code"] },
];

export default function About() {
  return (
    <section id="skills" className="site-shell section-space">
      <div className="section-intro" data-reveal>
        <p className="section-kicker">03 / Skills</p>
        <h2 className="section-heading">Technical skills</h2>
      </div>
      <dl className="skills-grid" data-reveal>
        {skills.map(({ name, items }) => (
          <div key={name} className="skill-panel">
            <dt>{name}</dt>
            <dd className="flex flex-wrap gap-2">
              {items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}
            </dd>
          </div>
        ))}
      </dl>
      <div className="section-intro education-heading" data-reveal>
        <p className="section-kicker">04 / Education</p>
        <h2 className="section-heading">Education & training</h2>
      </div>
      <div className="education-grid" data-reveal>
        <article className="skill-panel">
          <p className="mb-3 text-sm text-violet-300">2022–2026 · CGPA 8.15</p>
          <h3 className="text-lg font-semibold">B.Tech in Computer Science & Engineering</h3>
          <p className="mt-1 text-violet-100">Techno India NJR Institute of Technology, Udaipur</p>
        </article>
        <article className="skill-panel">
          <p className="mb-3 text-sm text-violet-300">August–October 2024</p>
          <h3 className="text-lg font-semibold">Full Stack Web Development Training</h3>
          <p className="mt-1 text-violet-100">Grras Training Institute</p>
          <p className="mt-2 text-sm text-violet-200">Hands-on MERN stack training covering REST APIs, authentication, CRUD operations, and client-server communication.</p>
        </article>
      </div>
    </section>
  );
}

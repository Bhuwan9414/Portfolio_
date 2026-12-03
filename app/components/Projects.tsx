const projects = [
  {
    name: "Workout Tracker & Planner",
    summary: "Plan a routine, log the exercises you actually perform, and review duration and training volume in your workout history.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Redis", "Docker", "JWT", "Zod"],
    accent: "violet",
    flowCaption: "From a workout request to saved data",
    flow: [
      { name: "React client", description: "Plan routines and log exercises and sets." },
      { name: "Express routing and middleware", description: "Check authentication, rate limits, and request data." },
      { name: "Controllers and services", description: "Handle active workouts, set completion, and training volume." },
      { name: "PostgreSQL and Redis", description: "Store workout records in PostgreSQL and cache exercise data in Redis." },
    ],
    highlights: [
      { title: "Workout logic", description: "Track planned versus completed exercises, record sets during an active session, and see how much training you did afterward." },
      { title: "Database migration", description: "Moved workout data from MongoDB to PostgreSQL and defined relational schemas, constraints, and SQL operations." },
      { title: "Exercise caching", description: "Cached frequently accessed exercise data with expiration and invalidation. Reads fall back to PostgreSQL if Redis is unavailable." },
    ],
    implementation: [
      "Used JWT access and refresh tokens with rotation and token-family tracking to detect refresh-token reuse.",
      "Implemented logout, password changes, and email-based password reset.",
      "Added Zod request validation and API rate limiting. Used Docker Compose to configure the backend containers, networks, and volumes.",
    ],
  },
  {
    name: "Task Management App",
    summary: "Create, view, edit, and delete tasks in a React interface backed by an Express REST API.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Mongoose", "Redis", "Docker", "JWT", "Zod"],
    accent: "blue",
    flowCaption: "From a task action to a database operation",
    flow: [
      { name: "React client", description: "Send task actions to the backend over HTTP." },
      { name: "Express routing and middleware", description: "Authenticate requests, validate input, and apply rate limits." },
      { name: "Controllers and services", description: "Handle task creation, retrieval, updates, and deletion." },
      { name: "MongoDB and Redis", description: "Persist task records with Mongoose and cache frequently accessed data." },
    ],
    highlights: [
      { title: "Task API", description: "Designed task schemas and separated HTTP handling from business logic for all four CRUD operations." },
      { title: "Session management", description: "Rotated JWT refresh tokens and tracked token families to detect reuse. Added logout, password changes, and email-based reset." },
      { title: "Cache fallback", description: "Set expiration and invalidation rules for cached data. Requests can still read from the database when Redis is unavailable." },
    ],
    implementation: [
      "Connected the React frontend to the Express API for creating tasks, fetching records, editing them, and deleting them.",
      "Integrated Zod request validation and rate limiting at the API.",
      "Packaged the backend with Docker and used Compose to configure containers, networking, and persistent volumes.",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="site-shell section-space">
      <h2 className="section-heading" data-reveal>Selected projects</h2>
      <div className="project-list">
        {projects.map((project) => (
          <article key={project.name} className="project" data-accent={project.accent}>
            <div className="project-copy" data-reveal>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((technology) => <li className="skill-tag" key={technology}>{technology}</li>)}
              </ul>
            </div>
            <figure className="project-visual" data-reveal>
              <figcaption>{project.flowCaption}</figcaption>
              <ol className="architecture">
                {project.flow.map(({ name, description }) => (
                  <li key={name}>
                    <strong>{name}</strong>
                    <span>{description}</span>
                  </li>
                ))}
              </ol>
            </figure>
            <div className="project-build" data-reveal>
              <h4 className="project-build-heading">What I built</h4>
              <dl className="project-highlights">
                {project.highlights.map(({ title, description }) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
              <details className="project-details">
                <summary>More implementation details</summary>
                <ul className="detail-list project-detail-list mt-4">
                  {project.implementation.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

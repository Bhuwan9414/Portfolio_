type Project = {
  name: string;
  summary: string;
  stack: string[];
  accent: "violet" | "blue";
  stats?: { value: string; label: string }[];
  flowCaption: string;
  flow: { name: string; description: string }[];
  highlights: { title: string; description: string }[];
  implementation: string[];
};

const projects: Project[] = [
  {
    name: "Workout Tracker & Planner",
    summary: "A full-stack fitness app. You build routines, run a live workout set by set, and track weekly and monthly progress. The backend is an Express 5 API on PostgreSQL, with Redis caching and rotating refresh-token sessions.",
    stack: ["Node.js", "Express", "PostgreSQL", "Redis", "JWT", "Zod", "Nodemailer", "Docker", "Jest", "React", "Tailwind CSS"],
    accent: "violet",
    stats: [
      { value: "20+", label: "REST endpoints" },
      { value: "10", label: "PostgreSQL tables" },
      { value: "5", label: "API modules" },
    ],
    flowCaption: "Request path through the API",
    flow: [
      { name: "React client", description: "An Axios interceptor attaches the access token and refreshes it automatically on a 401." },
      { name: "Express middleware", description: "JWT verification, Zod validation, and rate limiting on password reset." },
      { name: "Controllers and services", description: "Auth, routines, exercises, workouts, and analytics, with business logic kept in services." },
      { name: "PostgreSQL and Redis", description: "Relational data in PostgreSQL; the exercise catalogue cached in Redis." },
    ],
    highlights: [
      { title: "Refresh-token rotation", description: "Refresh tokens are stored only as SHA-256 hashes and rotated on every use inside a row-locked transaction (SELECT … FOR UPDATE). Reusing an old token revokes the whole token family." },
      { title: "Stampede-safe caching", description: "Exercise queries are cached in Redis. On a cache miss, a SET NX lock lets one request query PostgreSQL while the others wait for the result. If Redis is down, reads go straight to PostgreSQL." },
      { title: "Analytics in SQL", description: "Weekly and monthly stats combine generate_series, date_trunc, and a LEFT JOIN, so weeks with no workouts show as zero instead of leaving gaps in the charts." },
      { title: "Live workout sessions", description: "Starting a routine copies its planned sets into a new workout, and each set records the actual reps and weight. Users can have one active workout at a time. Duration and volume (Σ weight × reps) are calculated when it finishes." },
      { title: "Secure password reset", description: "Reset tokens are hashed, single-use, expire after 15 minutes, and are sent by email with Nodemailer. Requests are rate-limited, and a successful reset signs the user out of every session." },
      { title: "MongoDB to PostgreSQL", description: "Migrated from MongoDB and Mongoose to a normalised schema (routines → exercises → sets, workouts → exercises → sets). SQL joins rebuild the nested JSON the API returns." },
    ],
    implementation: [
      "Searchable, filterable, paginated exercise catalogue. Sort columns come from an allow-list, and every value is passed as a query parameter, which prevents SQL injection.",
      "The refresh token lives in an httpOnly cookie limited to /api/auth, and the one-hour access token goes in the Authorization header. On the client, simultaneous 401 responses share a single refresh request.",
      "A custom AppError class and central error middleware return consistent JSON error responses.",
      "Docker Compose runs the API alongside PostgreSQL 16, starting the API only after a health check confirms the database is ready. Data lives in a named volume.",
      "A Jest and Supertest API test confirms that invalid registration data is rejected before it reaches the database.",
      "React frontend with React Hook Form and Zod forms, protected routes, and custom bar charts for workout consistency and volume.",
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
      <div className="section-intro" data-reveal>
        <p className="section-kicker">01 / Projects</p>
        <h2 className="section-heading">Featured projects</h2>
        <p className="section-lede">Full-stack apps where I owned the backend: authentication, relational data modelling, validation, caching, and containerised deployment.</p>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <article key={project.name} className="project" data-accent={project.accent}>
            <div className="project-copy" data-reveal>
              <p className="project-index">Project {String(index + 1).padStart(2, "0")}</p>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              {project.stats && (
                <dl className="project-stats">
                  {project.stats.map(({ value, label }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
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

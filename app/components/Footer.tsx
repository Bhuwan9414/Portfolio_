const profiles = [
  ["GitHub", "https://github.com/Bhuwan9414"],
  ["LinkedIn", "https://www.linkedin.com/in/bhuwan-suthar"],
  ["LeetCode", "https://leetcode.com/u/bhuwan1001/"],
];

export default function Footer() {
  return (
    <footer id="contact" className="site-shell footer">
      <div className="contact-panel" data-reveal>
        <p className="section-kicker">05 / Contact</p>
        <h2 className="section-heading">Let&apos;s connect</h2>
        <p className="contact-lede">
          Want to talk about backend development, APIs, or system design? Email is the quickest way to reach me.
        </p>
        <a href="mailto:sutharbhuwan2@gmail.com" className="site-button site-button-primary contact-email">
          sutharbhuwan2@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {profiles.map(([label, href]) => (
            <li key={label}>
              <a className="site-button site-button-secondary" href={href} target="_blank" rel="noopener noreferrer">
                {label} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Bhuwan Suthar</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}

const profiles = [
  ["GitHub", "https://github.com/Bhuwan9414"],
  ["LinkedIn", "https://www.linkedin.com/in/bhuwan-suthar"],
  ["LeetCode", "https://leetcode.com/u/bhuwan1001/"],
];

export default function Footer() {
  return (
    <footer id="contact" className="site-shell footer">
      <div className="contact-panel" data-reveal>
        <h2 className="section-heading">Let&apos;s connect</h2>
        <a href="mailto:sutharbhuwan2@gmail.com" className="contact-email">
          sutharbhuwan2@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <ul className="mt-7 flex flex-wrap justify-center gap-3">
          {profiles.map(([label, href]) => (
            <li key={label}>
              <a className="site-button site-button-secondary" href={href}>{label} <span aria-hidden="true">↗</span></a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

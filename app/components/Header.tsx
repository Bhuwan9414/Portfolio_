const navigation = [
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#about"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="site-shell header-nav">
        <a href="#home" className="brand">
          <span aria-hidden="true" className="brand-mark">BS</span>
          <span>Bhuwan Suthar</span>
        </a>
        <ul className="nav-links">
          {navigation.map(([label, href]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

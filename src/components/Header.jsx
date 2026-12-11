import { useState, useEffect } from "react";

export default function Header({
  onSelectCategory,
  onOpenDrawer,
  drawerOpen
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`} id="site-header">
      <div className="container header-single-row">
        <div className="header-left-group">
          <button
            type="button"
            className="mobile-menu-trigger"
            id="drawer-open"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={onOpenDrawer}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <a href="#home" className="brand-logo" aria-label="THE VIRASHAT Home">
            <span className="brand-star" aria-hidden="true">✦</span>
            <span className="brand-wordmark">
              <span className="brand-prefix">THE</span>
              <span className="brand-title">VIRASHAT</span>
            </span>
          </a>
        </div>

        <nav className="primary-nav" aria-label="Primary">
          <ul className="nav-list">
            <li><a href="#home" className="nav-link active">Home</a></li>
            <li>
              <a href="#spices" className="nav-link" onClick={() => onSelectCategory("all")}>
                Spices
              </a>
            </li>
            <li><a href="#sweets" className="nav-link">Sweets</a></li>
            <li><a href="#about-us" className="nav-link">About Us</a></li>
            <li><a href="#contact-us" className="nav-link">Contact Us</a></li>
          </ul>
        </nav>

        <div className="header-spacer" aria-hidden="true" />
      </div>
    </header>
  );
}

import { BRAND } from "../data/catalog";

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="site-footer" id="footer-contact">
      <div className="container footer-columns">
        <div className="footer-col footer-about">
          <a href="#home" className="brand-logo footer-logo" aria-label="THE VIRASHAT Home">
            <img
              src="/assets/images/virashat-logo.jpg"
              alt="THE VIRASHAT — Pure Spices • Rich Heritage"
              className="brand-logo-img brand-logo-img--footer"
              width="160"
              height="160"
            />
          </a>
          <p className="footer-text">
            Pure Spices • Rich Heritage. THE VIRASHAT brings pure Indian spices and traditional khoa-based
            Special Chamcham sweets together for everyday cooking and festive celebrations.
          </p>
          {/* <a href="#about-us" className="dt-sc-btn dt-sc-btn-sm">Read More</a> */}
        </div>

        <div className="footer-col">
          <h3>Spices</h3>
          <ul>
            <li><a href="#spices" onClick={() => onSelectCategory("ground")}>Turmeric Powder (Haldi)</a></li>
            <li><a href="#spices" onClick={() => onSelectCategory("ground")}>Red Chilli Powder (Lal Mirch)</a></li>
            <li><a href="#spices" onClick={() => onSelectCategory("ground")}>Coriander &amp; Cumin Powder</a></li>
            <li><a href="#spices" onClick={() => onSelectCategory("whole")}>Whole Seeds &amp; Black Pepper</a></li>
            <li><a href="#spices" onClick={() => onSelectCategory("blends")}>Garam Masala, Hing &amp; Salts</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Special Sweets</h3>
          <ul>
            <li><a href="#sweets">Special Chamcham</a></li>
            <li><a href="#sweets">Chamcham – 2 Pieces Pack</a></li>
            <li><a href="#sweets">Chamcham – 4 Pieces Pack</a></li>
            <li><a href="#about-us">A Sweet Tradition</a></li>
            <li><a href="#sweets">Festive Gifting</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#spices" onClick={() => onSelectCategory("all")}>Best Spices</a></li>
            <li><a href="#sweets">Special Sweets</a></li>
            <li><a href="#about-us">About Us</a></li>
            <li><a href="#contact-us">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact us</h3>
          <ul>
            <li><strong>{BRAND.founder}</strong> ({BRAND.role})</li>
            <li><strong>Address:</strong> {BRAND.address}</li>
            <li><strong>Warehouse:</strong> {BRAND.warehouseAddress}</li>
            <li><a href={`tel:+91${BRAND.phone}`}>+91 {BRAND.phone}</a></li>
            <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>{BRAND.copyright}</p>
          <p>{BRAND.sweetsTagline}</p>
        </div>
      </div>
    </footer>
  );
}

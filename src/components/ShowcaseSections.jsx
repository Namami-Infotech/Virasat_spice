import { BRAND, SWEETS } from "../data/catalog";

export default function ShowcaseSections({
  onOpenQuickView,
  selectedVariants,
  onSelectVariant
}) {
  return (
    <>
      {/* 3. Special Sweets Product Section (Same 3D Rounded Card Design as Spices) */}
      <section id="sweets" className="section-pad home-sweets-carousel" aria-label="THE VIRASHAT Special Sweets">
        <div className="container">
          <div className="dt-sc-heading">
            <h2 className="dt-sc-main-heading">{BRAND.sweetsTitle}</h2>
            <p className="dt-sc-heading-description">{BRAND.sweetsTagline}</p>
          </div>

          <div className="waffy-products-grid waffy-products-grid--sweets">
            {SWEETS.map((sweet) => {
              const variants = sweet.variants || [];
              const sel = selectedVariants?.[sweet.id] || { weightIdx: 0, viewIdx: 0 };
              const activeVariant = variants[sel.weightIdx] || variants[0];
              const frontImg = activeVariant ? activeVariant.front : sweet.image;
              const backImg = activeVariant ? activeVariant.back : null;
              const isFlipped = sel.viewIdx === 1 && Boolean(backImg);

              const handleImageClick = () => {
                if (backImg) {
                  onSelectVariant(sweet.id, sel.weightIdx, isFlipped ? 0 : 1);
                } else {
                  onOpenQuickView(sweet.id);
                }
              };

              return (
                <article key={sweet.id} className={`products ${isFlipped ? "is-flipped" : ""}`}>
                  <div className="product-container">
                    <span className="badge--sale">{sweet.badge}</span>
                    <button
                      type="button"
                      className={`product-img-frame ${backImg ? "has-back-img" : ""}`}
                      onClick={handleImageClick}
                      aria-label={
                        backImg
                          ? `Toggle front and back view for ${sweet.fullTitle}`
                          : `View details for ${sweet.name}`
                      }
                    >
                      <span className="product-img-inner">
                        <img
                          src={frontImg}
                          alt={`${sweet.name} front`}
                          className="img-front"
                          width="600"
                          height="600"
                        />
                        {backImg && (
                          <img
                            src={backImg}
                            alt={`${sweet.name} back`}
                            className="img-back"
                            width="600"
                            height="600"
                          />
                        )}
                      </span>
                    </button>
                  </div>

                  <div className="product-detail">
                    <button
                      type="button"
                      className="grid-link__title"
                      style={{ background: "none", border: 0, padding: 0 }}
                      onClick={() => onOpenQuickView(sweet.id)}
                    >
                      {sweet.name}
                    </button>
                    <p className="product-subtitle-orange">{sweet.hindi}</p>
                    <p className="waffy-product-desc">{sweet.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. About Us Section (Our Story — Top-to-Bottom over Dark Spice Wheel) */}
      <section id="about-us" className="section-pad home-about-section" aria-label="About THE VIRASHAT">
        <div className="container">
          <div className="about-story-stack">
            <p className="about-story-eyebrow">OUR STORY</p>
            <h2 className="about-story-title">
              Pure Food. <em>Rich Heritage.</em>
            </h2>
            <p className="about-story-copy">
              THE VIRASHAT brings premium spices and traditional Indian sweets together under one
              heritage-inspired brand. We focus on presentation, quality, and the warmth of Indian
              food traditions — so every pack feels as considered as the cooking it becomes a part of.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Contact Us Section (Get in Touch — 4-Card Layout, No Follow Us) */}
      <section id="contact-us" className="section-pad home-contact-section" aria-label="Contact THE VIRASHAT">
        <div className="contact-dots-decor" aria-hidden="true" />
        <div className="container">
          <div className="contact-header-block">
            <div className="contact-kicker-row">
              <span className="contact-kicker-line" aria-hidden="true" />
              <span className="contact-kicker-pill">Get in Touch</span>
              <span className="contact-kicker-line" aria-hidden="true" />
            </div>
            <h2 className="contact-main-title">
              Contact <span>Us</span>
            </h2>
            <p className="contact-main-subtitle">
              We&apos;d love to hear from you. Reach out anytime!
            </p>
            <span className="contact-title-bar" aria-hidden="true" />
          </div>

          <div className="contact-cards-grid">
            <article className="contact-info-card">
              <div className="contact-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
              </div>
              <h3 className="contact-info-title">Our Address</h3>
              <p className="contact-info-value">{BRAND.address}</p>
              <span className="contact-card-accent" aria-hidden="true" />
            </article>

            <article className="contact-info-card">
              <div className="contact-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M12 3 2 8v13h6v-6h8v6h6V8L12 3zm0 2.3 8 4V19h-2v-6H6v6H4V9.3l8-4z" />
                </svg>
              </div>
              <h3 className="contact-info-title">Warehouse Address</h3>
              <p className="contact-info-value">{BRAND.warehouseAddress}</p>
              <span className="contact-card-accent" aria-hidden="true" />
            </article>

            <article className="contact-info-card">
              <div className="contact-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
              </div>
              <h3 className="contact-info-title">Phone / WhatsApp</h3>
              <p className="contact-info-value">
                <a href={`tel:+91${BRAND.phone}`}>+91 {BRAND.phone}</a>
              </p>
              <span className="contact-card-accent" aria-hidden="true" />
            </article>

            <article className="contact-info-card">
              <div className="contact-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </div>
              <h3 className="contact-info-title">Email Us</h3>
              <p className="contact-info-value">
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </p>
              <span className="contact-card-accent" aria-hidden="true" />
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

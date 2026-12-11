import { useState, useEffect } from "react";
import { SPICES } from "../data/catalog";

const CARDS_PER_VIEW = 4;

export default function CatalogSection({
  onOpenQuickView,
  activeCategory,
  selectedVariants,
  onSelectVariant
}) {
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    if (!activeCategory || activeCategory === "all") {
      setStartIndex(0);
      return;
    }
    const idx = SPICES.findIndex((s) => s.category === activeCategory);
    if (idx !== -1) {
      setStartIndex(Math.min(idx, Math.max(0, SPICES.length - CARDS_PER_VIEW)));
    }
  }, [activeCategory]);

  const maxStart = Math.max(0, SPICES.length - CARDS_PER_VIEW);

  const handlePrev = () => {
    setStartIndex((prev) => {
      if (prev <= 0) return maxStart;
      return Math.max(0, prev - CARDS_PER_VIEW);
    });
  };

  const handleNext = () => {
    setStartIndex((prev) => {
      if (prev >= maxStart) return 0;
      return Math.min(maxStart, prev + CARDS_PER_VIEW);
    });
  };

  const visibleSpices = SPICES.slice(startIndex, startIndex + CARDS_PER_VIEW);

  return (
    <section id="spices" className="section-pad home-product-carousel">
      <div className="container">
        <div className="dt-sc-heading">
          <h2 className="dt-sc-main-heading">Best Products</h2>
          <p className="dt-sc-heading-description">
            THE VIRASHAT — Pure Spices • Rich Heritage.
          </p>
        </div>

        {/* 4-Column 3D Rounded Product Cards (No Search/Like Icons on Pic; Hover/Click toggles Front/Back & Zooms Big) */}
        <div className="waffy-products-grid">
          {visibleSpices.map((product) => {
            const variants = product.variants || [];
            const sel = selectedVariants?.[product.id] || { weightIdx: 0, viewIdx: 0 };
            const activeWeight = variants[sel.weightIdx] || variants[0];
            const frontImg = activeWeight ? activeWeight.front : product.image;
            const backImg = activeWeight ? activeWeight.back : null;
            const isFlipped = sel.viewIdx === 1 && Boolean(backImg);

            const handleImageClick = () => {
              if (backImg) {
                onSelectVariant(product.id, sel.weightIdx, isFlipped ? 0 : 1);
              } else {
                onOpenQuickView(product.id);
              }
            };

            return (
              <article key={product.id} className={`products ${isFlipped ? "is-flipped" : ""}`}>
                <div className="product-container">
                  <span className="badge--sale">{product.badge}</span>
                  <button
                    type="button"
                    className={`product-img-frame ${backImg ? "has-back-img" : ""}`}
                    onClick={handleImageClick}
                    aria-label={
                      backImg
                        ? `Toggle front and back view for ${product.fullTitle}`
                        : `Inspect ${product.fullTitle}`
                    }
                  >
                    <span className="product-img-inner">
                      <img
                        src={frontImg}
                        alt={`${product.fullTitle}${activeWeight ? ` ${activeWeight.weight}` : ""} front`}
                        className="img-front"
                        width="600"
                        height="600"
                      />
                      {backImg && (
                        <img
                          src={backImg}
                          alt={`${product.fullTitle}${activeWeight ? ` ${activeWeight.weight}` : ""} back`}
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
                    onClick={() => onOpenQuickView(product.id)}
                  >
                    {product.name}
                  </button>
                  <p className="product-subtitle-orange">{product.hindi}</p>

                  {variants.length > 0 && (
                    <div className="variant-swatches-wrap">
                      <div className="swatch-row" role="group" aria-label={`Choose pack weight for ${product.name}`}>
                        {variants.map((v, wIdx) => (
                          <button
                            key={v.weight}
                            type="button"
                            className={`swatch-pill ${wIdx === sel.weightIdx ? "is-selected" : ""}`}
                            aria-pressed={wIdx === sel.weightIdx}
                            onClick={() => onSelectVariant(product.id, wIdx, sel.viewIdx)}
                          >
                            {v.weight}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="waffy-product-desc">{product.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Waffy Prev / Next Circular Arrows below the 4-card row */}
        <div className="waffy-carousel-nav" aria-label="Browse spices carousel">
          <button
            type="button"
            className="waffy-carousel-arrow"
            aria-label="Previous spices"
            onClick={handlePrev}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <span className="waffy-carousel-count">
            {startIndex + 1}–{Math.min(startIndex + CARDS_PER_VIEW, SPICES.length)} of {SPICES.length} Spices
          </span>
          <button
            type="button"
            className="waffy-carousel-arrow"
            aria-label="Next spices"
            onClick={handleNext}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

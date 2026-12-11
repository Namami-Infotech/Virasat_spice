import { HERO_SLIDES } from "../data/catalog";

export default function HeroSlideshow({ onSelectCategory }) {
  const slide = HERO_SLIDES[0];

  return (
    <section
      id="home"
      className="home-slideshow-section"
      aria-label="THE VIRASHAT Hero Banner"
    >
      <article className="hero-slide is-active">
        <img
          src={slide.image}
          alt={slide.alt}
          className="slide-img"
          fetchPriority="high"
          width="1600"
          height="900"
        />
        <div className="slide-scrim" aria-hidden="true" />
        <div className="slider-content">
          <h1 className="slide-heading">{slide.heading}</h1>
          <p className="slide-sub-heading-2">{slide.subHeading}</p>
          <div className="slide-cta-wrap">
            <a
              href={slide.ctaHref}
              className="dt-sc-btn dt-sc-btn-hero"
              onClick={() => {
                if (slide.filter) onSelectCategory(slide.filter);
              }}
            >
              {slide.ctaLabel}
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}

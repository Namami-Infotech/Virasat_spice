import { useEffect, useRef } from "react";
import { BRAND, PRODUCTS } from "../data/catalog";

function useLightDismissFallback(ref) {
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dlg.close();
    };

    dlg.addEventListener("pointerdown", onDown);
    dlg.addEventListener("pointerup", onUp);
    return () => {
      dlg.removeEventListener("pointerdown", onDown);
      dlg.removeEventListener("pointerup", onUp);
    };
  }, [ref]);
}

export function QuickViewDialog({
  productId,
  onClose,
  selectedVariants,
  onSelectVariant
}) {
  const ref = useRef(null);
  useLightDismissFallback(ref);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (productId && !dlg.open) dlg.showModal();
    if (!productId && dlg.open) dlg.close();
  }, [productId]);

  const product = PRODUCTS.find((p) => p.id === productId);
  const variants = product?.variants || [];
  const sel = product ? selectedVariants?.[product.id] || { weightIdx: 0, viewIdx: 0 } : { weightIdx: 0, viewIdx: 0 };
  const activeWeight = variants[sel.weightIdx] || variants[0];
  const frontImg = activeWeight ? activeWeight.front : product?.image;
  const backImg = activeWeight ? activeWeight.back : null;
  const isFlipped = sel.viewIdx === 1 && Boolean(backImg);

  return (
    <dialog
      ref={ref}
      className="modal-dialog quickview-dialog"
      id="quickview-dialog"
      closedby="any"
      aria-labelledby="qv-title"
      onClose={onClose}
    >
      <div className="modal-dialog-inner">
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close product details"
          onClick={() => ref.current?.close()}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {product && (
          <div className="qv-grid">
            <button
              type="button"
              className={`qv-img-btn ${backImg ? "has-back-img" : ""} ${isFlipped ? "is-flipped" : ""}`}
              onClick={() => {
                if (backImg) onSelectVariant(product.id, sel.weightIdx, isFlipped ? 0 : 1);
              }}
              aria-label={backImg ? "Click or hover to view front and back" : product.fullTitle}
            >
              <span className="qv-img-inner">
                <img src={frontImg} alt={product.fullTitle} className="qv-img img-front" width="480" height="360" />
                {backImg && (
                  <img src={backImg} alt={`${product.fullTitle} back`} className="qv-img img-back" width="480" height="360" />
                )}
              </span>
            </button>
            <div className="qv-details">
              <p className="qv-eyebrow">
                {product.categoryLabel} • #{String(product.number).padStart(2, "0")}
              </p>
              <h1 id="qv-title">{product.fullTitle}</h1>
              <p className="qv-desc">{product.description}</p>

              {variants.length > 0 && (
                <div className="variant-swatches-wrap" style={{ marginTop: "1rem", alignItems: "flex-start" }}>
                  <div className="swatch-row" role="group" aria-label="Choose pack weight">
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

              <div className="qv-footer">
                <a
                  href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                    `Hello THE VIRASHAT, I would like to enquire about ${product.fullTitle}${activeWeight ? ` (${activeWeight.weight})` : ""}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dt-sc-btn dt-sc-btn-gold"
                  autoFocus
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

export function WishlistDialog({ open, onClose, wishlist, onToggleWishlist }) {
  const ref = useRef(null);
  useLightDismissFallback(ref);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    if (!open && dlg.open) dlg.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="modal-dialog wishlist-dialog"
      id="wishlist-dialog"
      closedby="any"
      aria-labelledby="wl-title"
      onClose={onClose}
    >
      <div className="modal-dialog-inner">
        <div className="modal-header-bar">
          <h1 id="wl-title" className="modal-heading">Your Wishlist</h1>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close wishlist"
            onClick={() => ref.current?.close()}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="wishlist-items">
          {wishlist.length === 0 ? (
            <p className="cart-empty">
              Your wishlist is empty. Tap the heart icon on any spice to save it here.
            </p>
          ) : (
            wishlist.map((id) => {
              const p = PRODUCTS.find((item) => item.id === id);
              if (!p) return null;
              return (
                <div key={p.id} className="wishlist-row">
                  <img src={p.image} alt={p.fullTitle} width="64" height="64" />
                  <div className="wishlist-row-info">
                    <strong>{p.fullTitle}</strong>
                    <span>{p.categoryLabel}</span>
                  </div>
                  <a
                    href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                      `Hello THE VIRASHAT, I would like to enquire about ${p.fullTitle}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-sc-btn dt-sc-btn-gold dt-sc-btn-sm"
                  >
                    Enquire
                  </a>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => onToggleWishlist(p.id)}
                  >
                    Remove
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </dialog>
  );
}

export function MobileDrawer({ open, onClose, onSelectCategory }) {
  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);

  const closeAnimated = () => {
    const scroller = scrollerRef.current;
    if (scroller) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
    } else {
      drawerRef.current?.close();
    }
  };

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          onClose();
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    let onScroll = null;
    if (!CSS.supports("animation-timeline: scroll()")) {
      onScroll = () => {
        const ratio = 1 - scroller.scrollLeft / Math.max(sheet.offsetWidth, 1);
        drawer.style.setProperty("--drawer-backdrop", String(Math.max(0, Math.min(1, ratio))));
      };
      scroller.addEventListener("scroll", onScroll);
    }

    return () => {
      observer.disconnect();
      if (onScroll) scroller.removeEventListener("scroll", onScroll);
    };
  }, [onClose]);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    if (open && !drawer.open) {
      (async () => {
        drawer.showModal();
        if (!CSS.supports("scroll-initial-target", "nearest")) {
          scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        }
        scroller.scrollTo({ left: 0, behavior: "auto" });
      })();
    }
  }, [open]);

  return (
    <dialog
      ref={drawerRef}
      className="nav-drawer"
      id="mobile-nav-drawer"
      aria-label="Navigation menu"
      onClick={(e) => {
        if (sheetRef.current && !sheetRef.current.contains(e.target)) {
          closeAnimated();
        }
      }}
      onCancel={(e) => {
        if (e.cancelable) {
          e.preventDefault();
          closeAnimated();
        }
      }}
      onClose={onClose}
    >
      <div className="drawer-scroller" ref={scrollerRef}>
        <nav className="drawer-sheet" ref={sheetRef} aria-label="Mobile Navigation">
          <div className="drawer-sheet-header">
            <span className="brand-logo">
              <img
                src="/assets/images/virashat-logo.jpg"
                alt="THE VIRASHAT — Pure Spices • Rich Heritage"
                className="brand-logo-img brand-logo-img--drawer"
                width="78"
                height="78"
              />
            </span>
            <button
              type="button"
              className="drawer-close-btn"
              aria-label="Close navigation menu"
              autoFocus
              onClick={closeAnimated}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <ul className="drawer-nav-list">
            <li><a href="#home" className="drawer-link" onClick={closeAnimated}>Home</a></li>
            <li>
              <a href="#spices" className="drawer-link" onClick={() => { onSelectCategory("all"); closeAnimated(); }}>
                Spices
              </a>
            </li>
            <li><a href="#sweets" className="drawer-link" onClick={closeAnimated}>Sweets</a></li>
            <li><a href="#about-us" className="drawer-link" onClick={closeAnimated}>About Us</a></li>
            <li><a href="#contact-us" className="drawer-link" onClick={closeAnimated}>Contact Us</a></li>
          </ul>
          <div className="drawer-footer-cta">
            <a
              href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                "Hello THE VIRASHAT, I would like to enquire about your products."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="dt-sc-btn dt-sc-btn-gold"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </dialog>
  );
}

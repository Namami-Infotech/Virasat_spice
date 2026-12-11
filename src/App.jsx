import { useState, useCallback } from "react";
import { PRODUCTS } from "./data/catalog";
import Header from "./components/Header";
import HeroSlideshow from "./components/HeroSlideshow";
import CatalogSection from "./components/CatalogSection";
import ShowcaseSections from "./components/ShowcaseSections";
import Footer from "./components/Footer";
import { QuickViewDialog, MobileDrawer } from "./components/Dialogs";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedVariants, setSelectedVariants] = useState(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, { weightIdx: 0, viewIdx: 0 }]))
  );
  const [quickViewId, setQuickViewId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSelectVariant = (productId, weightIdx, viewIdx) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: { weightIdx, viewIdx }
    }));
  };

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Header
        onSelectCategory={setActiveCategory}
        onOpenDrawer={() => setDrawerOpen(true)}
        drawerOpen={drawerOpen}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSlideshow onSelectCategory={setActiveCategory} />
        <CatalogSection
          activeCategory={activeCategory}
          onOpenQuickView={(id) => setQuickViewId(id)}
          selectedVariants={selectedVariants}
          onSelectVariant={handleSelectVariant}
        />
        <ShowcaseSections
          onOpenQuickView={(id) => setQuickViewId(id)}
          selectedVariants={selectedVariants}
          onSelectVariant={handleSelectVariant}
        />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      <MobileDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        onSelectCategory={setActiveCategory}
      />

      <QuickViewDialog
        productId={quickViewId}
        onClose={() => setQuickViewId(null)}
        selectedVariants={selectedVariants}
        onSelectVariant={handleSelectVariant}
      />
    </>
  );
}

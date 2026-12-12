import React, { useCallback, useRef, useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { BackgroundAnimation } from './components/BackgroundAnimation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoryHighlights } from './components/CategoryHighlights';
import { CollectionSection } from './components/CollectionSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { ToastNotifications } from './components/ToastNotifications';
import { CollectionGroup, JewelleryCategory, SortOption } from './types/jewellery';

const AppContent: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<CollectionGroup>('All');
  const [activeCategory, setActiveCategory] = useState<JewelleryCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectGroup = useCallback((group: CollectionGroup) => {
    setActiveGroup(group);
    setActiveCategory('ALL');
  }, []);

  const handleSelectCategory = useCallback(
    (category: JewelleryCategory | 'ALL') => {
      setActiveGroup('All');
      setActiveCategory(category);
      navigateToSection('collections');
    },
    [navigateToSection]
  );

  const handleApplySearch = useCallback(
    (query: string, category?: JewelleryCategory) => {
      setSearchQuery(query);
      if (category) {
        setActiveGroup('All');
        setActiveCategory(category);
      }
      navigateToSection('collections');
      window.setTimeout(() => searchInputRef.current?.focus(), 450);
    },
    [navigateToSection]
  );

  const handleRequestConciergeQuote = useCallback(
    (summaryText: string) => {
      setContactPrefill(summaryText);
      navigateToSection('contact');
    },
    [navigateToSection]
  );

  return (
    <div className="relative min-h-screen text-[#F5EFE6]">
      {/* Layer 1 & Layer 2: Permanent 36-Frame Jewellery Canvas + Translucent Overlay */}
      <BackgroundAnimation />

      {/* Layer 3: Navigation & Website Foreground Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          onNavigateSection={navigateToSection}
          onSelectCollectionGroup={handleSelectGroup}
          onOpenSearch={() => setSearchOverlayOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            onExploreCollections={() => {
              handleSelectGroup('All');
              navigateToSection('collections');
            }}
            onShopNow={() => {
              handleSelectGroup('All');
              setSortBy('popular');
              navigateToSection('collections');
            }}
          />

          <CategoryHighlights onSelectCategory={handleSelectCategory} />

          <CollectionSection
            activeGroup={activeGroup}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            sortBy={sortBy}
            onSelectGroup={setActiveGroup}
            onSelectCategory={setActiveCategory}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            searchInputRef={searchInputRef}
          />

          <AboutSection />

          <ContactSection
            prefilledMessage={contactPrefill}
            onClearPrefill={() => setContactPrefill('')}
          />
        </main>

        <Footer
          onNavigateSection={navigateToSection}
          onSelectCategory={handleSelectCategory}
        />
      </div>

      {/* Layer 4: Modals, Drawers, Overlays & Notifications */}
      <ProductDetailModal />
      <CartDrawer onRequestConciergeQuote={handleRequestConciergeQuote} />
      <WishlistDrawer />
      <SearchOverlay
        open={searchOverlayOpen}
        onClose={() => setSearchOverlayOpen(false)}
        onApplySearch={handleApplySearch}
      />
      <ToastNotifications />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
};

export default App;

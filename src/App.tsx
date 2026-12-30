import React, { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProperties } from './components/FeaturedProperties';
import { AboutSection } from './components/AboutSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { PropertyModal } from './components/PropertyModal';
import { ConsultationModal } from './components/ConsultationModal';
import { matchesPriceRange, PROPERTIES } from './data/properties';
import { Property, PropertyType, SearchFilters } from './types/property';

const INITIAL_FILTERS: SearchFilters = {
  location: 'all',
  propertyType: 'all',
  priceRange: 'all',
};

const SAVED_STORAGE_KEY = 'estately_saved_properties';

export const App: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [isSearching, setIsSearching] = useState(false);
  const [showAllProperties, setShowAllProperties] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationProperty, setConsultationProperty] = useState<Property | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = window.localStorage.getItem(SAVED_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  const hasActiveFilters =
    filters.location !== 'all' ||
    filters.propertyType !== 'all' ||
    filters.priceRange !== 'all';

  const displayedProperties = useMemo(() => {
    const filtered = PROPERTIES.filter((property) => {
      const matchLocation = filters.location === 'all' || property.location === filters.location;
      const matchType =
        filters.propertyType === 'all' || property.type === filters.propertyType;
      const matchPrice = matchesPriceRange(property.price, filters.priceRange);
      return matchLocation && matchType && matchPrice;
    });

    if (hasActiveFilters || showAllProperties) {
      return filtered;
    }
    return filtered.filter((p) => p.featured).slice(0, 4);
  }, [filters, hasActiveFilters, showAllProperties]);

  const scrollToProperties = () => {
    const el = document.querySelector('#properties');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearch = (nextFilters: SearchFilters) => {
    setIsSearching(true);
    window.setTimeout(() => {
      setFilters(nextFilters);
      setShowAllProperties(true);
      setIsSearching(false);
      scrollToProperties();
    }, 320);
  };

  const handleSelectCategory = (type: PropertyType) => {
    setFilters({
      location: 'all',
      propertyType: type,
      priceRange: 'all',
    });
    setShowAllProperties(true);
    scrollToProperties();
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setShowAllProperties(false);
  };

  const handleToggleSave = (propertyId: string) => {
    setSavedIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId],
    );
  };

  const openConsultation = (property: Property | null = null) => {
    setSelectedProperty(null);
    setConsultationProperty(property);
    setConsultationOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-charcoal">
      <Navbar
        onExploreClick={scrollToProperties}
        onBookClick={() => openConsultation(null)}
      />

      <main>
        <Hero
          filters={filters}
          isSearching={isSearching}
          onSearch={handleSearch}
          onExploreClick={scrollToProperties}
          onScheduleClick={() => openConsultation(null)}
        />

        <FeaturedProperties
          properties={displayedProperties}
          totalCount={PROPERTIES.length}
          filters={filters}
          showAll={showAllProperties}
          hasActiveFilters={hasActiveFilters}
          savedIds={savedIds}
          onToggleShowAll={() => setShowAllProperties((prev) => !prev)}
          onResetFilters={handleResetFilters}
          onSelectProperty={setSelectedProperty}
          onToggleSave={handleToggleSave}
        />

        <AboutSection onLearnMoreClick={() => openConsultation(null)} />

        <CategoriesSection onSelectCategory={handleSelectCategory} />

        <ServicesSection />

        <TestimonialsSection />

        <CtaSection onBookConsultation={() => openConsultation(null)} />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onBookConsultation={() => openConsultation(null)}
      />

      <PropertyModal
        property={selectedProperty}
        isSaved={selectedProperty ? savedIds.includes(selectedProperty.id) : false}
        onClose={() => setSelectedProperty(null)}
        onToggleSave={handleToggleSave}
        onScheduleViewing={(property) => openConsultation(property)}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        preselectedProperty={consultationProperty}
        onClose={() => setConsultationOpen(false)}
      />
    </div>
  );
};

export default App;

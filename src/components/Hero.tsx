import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Loader2, MapPin, Search } from 'lucide-react';
import { LOCATIONS, PRICE_RANGE_OPTIONS } from '../data/properties';
import { PriceRangeKey, PropertyType, SearchFilters } from '../types/property';

interface HeroProps {
  filters: SearchFilters;
  isSearching: boolean;
  onSearch: (nextFilters: SearchFilters) => void;
  onExploreClick: () => void;
  onScheduleClick: () => void;
}

const PROPERTY_TYPES: { value: PropertyType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Property Types' },
  { value: 'Luxury Villa', label: 'Luxury Villas' },
  { value: 'Modern Apartment', label: 'Modern Apartments' },
  { value: 'Premium Penthouse', label: 'Premium Penthouses' },
  { value: 'Residential Home', label: 'Residential Homes' },
];

export const Hero: React.FC<HeroProps> = ({
  filters,
  isSearching,
  onSearch,
  onExploreClick,
  onScheduleClick,
}) => {
  const [location, setLocation] = useState(filters.location);
  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>(filters.propertyType);
  const [priceRange, setPriceRange] = useState<PriceRangeKey>(filters.priceRange);

  useEffect(() => {
    setLocation(filters.location);
    setPropertyType(filters.propertyType);
    setPriceRange(filters.priceRange);
  }, [filters]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ location, propertyType, priceRange });
  };

  return (
    <section id="home" className="relative bg-white pb-20 md:pb-24 lg:pb-20">
      {/* Full-width Architectural Hero Media */}
      <div className="relative min-h-[82vh] md:min-h-[86vh] lg:min-h-[88vh] w-full overflow-hidden bg-forest-dark flex items-center">
        <img
          src="/images/hero-villa.jpg"
          alt="Contemporary limestone luxury villa with mirror-still infinity pool surrounded by olive and cypress trees at golden hour"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Restrained atmospheric scrim strictly for editorial legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(16, 43, 36, 0.78) 0%, rgba(16, 43, 36, 0.45) 52%, rgba(16, 43, 36, 0.28) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-forest-dark/65 to-transparent"
          aria-hidden="true"
        />

        {/* Editorial Hero Copy */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-28 md:px-10 md:pt-36 md:pb-32 lg:px-14">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 text-[0.75rem] font-medium uppercase tracking-brand text-gold">
              <span className="inline-block h-[1px] w-8 bg-gold" aria-hidden="true" />
              Find Your Place
            </p>

            <h1 className="font-serif text-[2.85rem] font-medium leading-[1.06] tracking-[-0.015em] text-ivory sm:text-[3.75rem] md:text-[4.5rem] lg:text-[5.2rem]">
              Discover Spaces That Define Your Lifestyle.
            </h1>

            <p className="mt-6 max-w-xl text-[1rem] font-light leading-relaxed text-ivory/85 md:text-[1.125rem]">
              Explore exceptional properties designed around the way you want to live.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-forest-dark transition-all duration-300 hover:bg-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
              >
                Explore Properties
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>

              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center gap-2.5 border border-ivory/60 px-8 py-4 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-[2px] transition-all duration-300 hover:border-ivory hover:bg-ivory/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Calendar className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
                Schedule a Visit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Architectural Property Search Bar */}
      <div className="relative z-20 mx-auto -mt-16 w-full max-w-[1260px] px-6 md:-mt-14 md:px-10">
        <form
          onSubmit={handleSubmit}
          aria-label="Property search"
          className="bg-ivory border border-ivory-border shadow-search"
        >
          <div className="grid grid-cols-1 divide-y divide-ivory-border md:grid-cols-2 md:divide-y-0 lg:grid-cols-[1.25fr_1.1fr_1fr_auto] lg:divide-x">
            {/* Location */}
            <div className="flex flex-col px-6 py-5 md:border-b md:border-r md:border-ivory-border lg:border-b-0 lg:border-r-0 lg:px-7">
              <label
                htmlFor="hero-location"
                className="mb-1.5 flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-charcoal-light"
              >
                <MapPin className="h-3 w-3 text-gold" strokeWidth={1.7} aria-hidden="true" />
                Location
              </label>
              <select
                id="hero-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="editorial-select appearance-none w-full bg-transparent text-[0.95rem] font-medium text-charcoal focus:outline-none focus-visible:ring-1 focus-visible:ring-gold cursor-pointer"
              >
                <option value="all">All Locations</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div className="flex flex-col px-6 py-5 md:border-b md:border-ivory-border lg:border-b-0 lg:px-7">
              <label
                htmlFor="hero-type"
                className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-charcoal-light"
              >
                Property Type
              </label>
              <select
                id="hero-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as PropertyType | 'all')}
                className="editorial-select appearance-none w-full bg-transparent text-[0.95rem] font-medium text-charcoal focus:outline-none focus-visible:ring-1 focus-visible:ring-gold cursor-pointer"
              >
                {PROPERTY_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="flex flex-col px-6 py-5 md:border-r md:border-ivory-border lg:border-r-0 lg:px-7">
              <label
                htmlFor="hero-price"
                className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-charcoal-light"
              >
                Price Range
              </label>
              <select
                id="hero-price"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeKey)}
                className="editorial-select appearance-none w-full bg-transparent text-[0.95rem] font-medium text-charcoal focus:outline-none focus-visible:ring-1 focus-visible:ring-gold cursor-pointer"
              >
                {PRICE_RANGE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Action */}
            <div className="flex items-stretch p-3 lg:p-3.5">
              <button
                type="submit"
                disabled={isSearching}
                className="inline-flex w-full items-center justify-center gap-2.5 bg-forest px-8 py-4 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-forest-dark disabled:opacity-75 lg:min-w-[205px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {isSearching ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-gold" aria-hidden="true" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="h-3.5 w-3.5 text-gold" strokeWidth={1.8} aria-hidden="true" />
                    Search Properties
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

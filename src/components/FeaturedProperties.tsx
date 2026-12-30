import React from 'react';
import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Maximize2, RotateCcw } from 'lucide-react';
import { PRICE_RANGE_OPTIONS } from '../data/properties';
import { Property, SearchFilters } from '../types/property';
import { useReveal } from '../hooks/useReveal';

interface FeaturedPropertiesProps {
  properties: Property[];
  totalCount: number;
  filters: SearchFilters;
  showAll: boolean;
  hasActiveFilters: boolean;
  savedIds: string[];
  onToggleShowAll: () => void;
  onResetFilters: () => void;
  onSelectProperty: (property: Property) => void;
  onToggleSave: (propertyId: string) => void;
}

export const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
  properties,
  totalCount,
  filters,
  showAll,
  hasActiveFilters,
  savedIds,
  onToggleShowAll,
  onResetFilters,
  onSelectProperty,
  onToggleSave,
}) => {
  const { ref: headerRef, isVisible: headerVisible } = useReveal();

  const activePriceLabel = PRICE_RANGE_OPTIONS.find((o) => o.value === filters.priceRange)?.label;

  return (
    <section
      id="properties"
      className="scroll-mt-24 bg-white py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`reveal flex flex-col gap-6 border-b border-ivory-border pb-10 lg:flex-row lg:items-end lg:justify-between ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-brand text-gold-dark">
              <span className="inline-block h-[1px] w-7 bg-gold" aria-hidden="true" />
              Curated Portfolio
            </p>
            <h2 className="font-serif text-[2.4rem] font-medium leading-[1.12] text-forest sm:text-[3rem] lg:text-[3.4rem]">
              Exceptional Properties, Extraordinary Living.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-2 border border-ivory-border px-4 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-forest hover:text-forest"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                Reset Filters
              </button>
            ) : (
              <button
                type="button"
                onClick={onToggleShowAll}
                className="inline-flex items-center gap-2 border-b border-forest pb-1 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:border-gold hover:text-gold-dark"
              >
                {showAll ? 'Show Featured (4)' : `View All Properties (${totalCount})`}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* Active Search Filter Chips */}
        {hasActiveFilters && (
          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="mr-1 font-medium uppercase tracking-[0.14em] text-charcoal-light">
              Showing {properties.length} {properties.length === 1 ? 'residence' : 'residences'}:
            </span>
            {filters.location !== 'all' && (
              <span className="bg-ivory px-3 py-1.5 text-forest border border-ivory-border">
                {filters.location}
              </span>
            )}
            {filters.propertyType !== 'all' && (
              <span className="bg-ivory px-3 py-1.5 text-forest border border-ivory-border">
                {filters.propertyType}
              </span>
            )}
            {filters.priceRange !== 'all' && activePriceLabel && (
              <span className="bg-ivory px-3 py-1.5 text-forest border border-ivory-border">
                {activePriceLabel}
              </span>
            )}
          </div>
        )}

        {/* Listings Grid or Empty State */}
        {properties.length === 0 ? (
          <div className="mt-14 border border-ivory-border bg-ivory px-6 py-20 text-center">
            <p className="font-serif text-[2rem] text-forest">
              No residences match your exact criteria.
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal-muted">
              Many of our finest listings are held privately off-market. Reset your filters to view
              the full portfolio or speak with an advisor for tailored introductions.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-8 inline-flex items-center gap-2 bg-forest px-7 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-dark"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              View All Residences
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-9 gap-y-14 md:grid-cols-2">
            {properties.map((property, index) => {
              const isSaved = savedIds.includes(property.id);
              return (
                <article
                  key={property.id}
                  style={{ transitionDelay: `${(index % 2) * 100}ms` }}
                  className="group flex flex-col border-b border-ivory-border pb-9"
                >
                  {/* Image Frame with subtle hover zoom */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
                    <button
                      type="button"
                      onClick={() => onSelectProperty(property)}
                      aria-label={`View details for ${property.name}`}
                      className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <img
                        src={property.image}
                        alt={`${property.name} — ${property.type} in ${property.location}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                      />
                    </button>

                    {/* Minimal Type Badge */}
                    <div className="pointer-events-none absolute left-4 top-4 bg-forest/90 px-3.5 py-1.5 backdrop-blur-sm">
                      <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-ivory">
                        {property.type}
                      </span>
                    </div>

                    {/* Save Bookmark Button */}
                    <button
                      type="button"
                      onClick={() => onToggleSave(property.id)}
                      aria-label={isSaved ? `Remove ${property.name} from saved` : `Save ${property.name}`}
                      aria-pressed={isSaved}
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-ivory/90 text-forest backdrop-blur-sm transition-colors hover:bg-ivory focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                    >
                      <Heart
                        className={`h-4 w-4 transition-colors ${
                          isSaved ? 'fill-gold text-gold' : 'text-forest'
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  </div>

                  {/* Property Editorial Details */}
                  <div className="mt-6 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-[1.95rem] font-medium leading-tight text-forest transition-colors duration-300 group-hover:text-forest-light">
                          <button
                            type="button"
                            onClick={() => onSelectProperty(property)}
                            className="text-left focus:outline-none focus-visible:underline"
                          >
                            {property.name}
                          </button>
                        </h3>
                        <p className="font-serif text-[1.6rem] font-medium tabular-nums text-charcoal">
                          {property.priceFormatted}
                        </p>
                      </div>

                      <p className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] text-charcoal-muted">
                        <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                        {property.neighborhood} · {property.location}
                      </p>

                      <p className="mt-4 text-[0.9rem] leading-relaxed text-charcoal-muted line-clamp-2">
                        {property.summary}
                      </p>
                    </div>

                    {/* Specs + View Details Row */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ivory-border pt-5">
                      <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-charcoal">
                        <div className="flex items-center gap-1.5">
                          <BedDouble className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
                          <dt className="sr-only">Bedrooms</dt>
                          <dd className="tabular-nums">{property.bedrooms} Beds</dd>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Bath className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
                          <dt className="sr-only">Bathrooms</dt>
                          <dd className="tabular-nums">{property.bathrooms} Baths</dd>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Maximize2 className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
                          <dt className="sr-only">Property area</dt>
                          <dd className="tabular-nums">{property.areaFormatted}</dd>
                        </div>
                      </dl>

                      <button
                        type="button"
                        onClick={() => onSelectProperty(property)}
                        className="group/btn inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-gold-dark focus:outline-none focus-visible:underline"
                      >
                        View Details
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                          strokeWidth={1.6}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

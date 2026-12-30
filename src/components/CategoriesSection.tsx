import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROPERTY_CATEGORIES, PROPERTIES } from '../data/properties';
import { PropertyType } from '../types/property';
import { useReveal } from '../hooks/useReveal';

interface CategoriesSectionProps {
  onSelectCategory: (type: PropertyType) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ onSelectCategory }) => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="categories" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div
          ref={ref}
          className={`reveal flex flex-col gap-5 border-b border-ivory-border pb-10 md:flex-row md:items-end md:justify-between ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-xl">
            <p className="mb-3 flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-brand text-gold-dark">
              <span className="inline-block h-[1px] w-7 bg-gold" aria-hidden="true" />
              Collections
            </p>
            <h2 className="font-serif text-[2.4rem] font-medium leading-[1.1] text-forest sm:text-[3rem] lg:text-[3.4rem]">
              Explore by Architecture.
            </h2>
          </div>

          <p className="max-w-md text-[0.92rem] leading-relaxed text-charcoal-muted">
            Select a residential collection to filter our curated portfolio by architectural
            character and setting.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_CATEGORIES.map((category) => {
            const count = PROPERTIES.filter((p) => p.type === category.type).length;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.type)}
                className="group relative aspect-[3/4] w-full overflow-hidden bg-forest-dark text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.055]"
                />
                {/* Restrained gradient scrim solely for crisp overlay typography */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/45 to-transparent transition-colors duration-500 group-hover:from-forest-dark/95"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-gold tabular-nums">
                    {count} {count === 1 ? 'Residence' : 'Residences'}
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <h3 className="font-serif text-[1.95rem] font-medium leading-[1.08] text-ivory">
                      {category.title}
                    </h3>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ivory/40 text-ivory transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-dark">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                  <p className="mt-2.5 text-[0.8rem] leading-relaxed text-ivory/75">
                    {category.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

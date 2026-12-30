import React, { useEffect, useState } from 'react';
import {
  Bath,
  BedDouble,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  X,
} from 'lucide-react';
import { Property } from '../types/property';

interface PropertyModalProps {
  property: Property | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onScheduleViewing: (property: Property) => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  isSaved,
  onClose,
  onToggleSave,
  onScheduleViewing,
}) => {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  const images = property.gallery.length > 0 ? property.gallery : [property.image];

  const handlePrev = () => {
    setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
    >
      <div
        className="fixed inset-0 bg-forest-dark/75 backdrop-blur-sm animate-modal-backdrop"
        onClick={onClose}
      />

      <div className="relative z-10 flex h-full w-full max-w-5xl flex-col overflow-hidden bg-white shadow-modal animate-modal-panel sm:h-auto sm:max-h-[90vh]">
        {/* Top Close Bar */}
        <div className="flex items-center justify-between border-b border-ivory-border bg-ivory px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest">
              {property.type}
            </span>
            <span className="h-3 w-[1px] bg-ivory-border" aria-hidden="true" />
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-gold-dark">
              {property.status}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(property.id)}
              aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
              aria-pressed={isSaved}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-forest transition-colors hover:bg-ivory-warm"
            >
              <Heart
                className={`h-3.5 w-3.5 ${isSaved ? 'fill-gold text-gold' : 'text-forest'}`}
                strokeWidth={1.6}
              />
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="p-2 text-charcoal transition-colors hover:text-forest focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto">
          {/* Interactive Gallery */}
          <div className="relative aspect-[16/10] w-full bg-forest-dark overflow-hidden">
            <img
              src={images[activeImage]}
              alt={`${property.name} — view ${activeImage + 1}`}
              className="h-full w-full object-cover object-center transition-opacity duration-500"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-ivory/90 text-forest transition-colors hover:bg-ivory"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-ivory/90 text-forest transition-colors hover:bg-ivory"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                </button>
                <div className="absolute bottom-4 right-4 bg-forest-dark/75 px-3 py-1 text-[0.68rem] tracking-[0.14em] text-ivory backdrop-blur-sm tabular-nums">
                  {activeImage + 1} / {images.length}
                </div>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 bg-ivory px-6 py-3 border-b border-ivory-border overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden transition-opacity ${
                    i === activeImage ? 'ring-2 ring-gold opacity-100' : 'opacity-55 hover:opacity-85'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Editorial Body */}
          <div className="grid grid-cols-1 gap-10 p-6 md:p-10 lg:grid-cols-[1.45fr_1fr]">
            <div>
              <h2
                id="property-modal-title"
                className="font-serif text-[2.3rem] font-medium leading-tight text-forest md:text-[2.7rem]"
              >
                {property.name}
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-charcoal-muted">
                <MapPin className="h-4 w-4 text-gold" strokeWidth={1.5} />
                {property.neighborhood} · {property.location}
              </p>

              {/* Specs Strip */}
              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-ivory-border py-5 sm:grid-cols-4">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-charcoal-light">
                    Bedrooms
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-serif text-xl text-forest tabular-nums">
                    <BedDouble className="h-4 w-4 text-gold-dark" strokeWidth={1.4} />
                    {property.bedrooms}
                  </p>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-charcoal-light">
                    Bathrooms
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-serif text-xl text-forest tabular-nums">
                    <Bath className="h-4 w-4 text-gold-dark" strokeWidth={1.4} />
                    {property.bathrooms}
                  </p>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-charcoal-light">
                    Interior
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-serif text-xl text-forest tabular-nums">
                    <Maximize2 className="h-4 w-4 text-gold-dark" strokeWidth={1.4} />
                    {property.areaSqFt.toLocaleString()} sf
                  </p>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-charcoal-light">
                    Year Built
                  </p>
                  <p className="mt-1 font-serif text-xl text-forest tabular-nums">
                    {property.yearBuilt}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest">
                  Residence Overview
                </h3>
                <p className="mt-3 text-[0.95rem] leading-[1.75] text-charcoal-muted">
                  {property.description}
                </p>
              </div>

              <div className="mt-8">
                <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest">
                  Architectural Highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {property.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.9rem] text-charcoal"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar: Price, Advisor & CTA */}
            <aside className="flex flex-col justify-between bg-ivory p-6 md:p-7 border border-ivory-border h-fit">
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                  Offered At
                </p>
                <p className="mt-1 font-serif text-[2.4rem] font-medium leading-none tabular-nums text-forest">
                  {property.priceFormatted}
                </p>
                {property.lotSize && (
                  <p className="mt-2 text-xs text-charcoal-muted">Lot Area: {property.lotSize}</p>
                )}

                <button
                  type="button"
                  onClick={() => onScheduleViewing(property)}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2.5 bg-forest px-6 py-4 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Calendar className="h-4 w-4 text-gold" strokeWidth={1.5} />
                  Schedule a Private Viewing
                </button>
              </div>

              <div className="mt-8 border-t border-ivory-border pt-6">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-charcoal-light">
                  Dedicated Advisor
                </p>
                <p className="mt-2 font-serif text-[1.45rem] text-forest">
                  {property.advisor.name}
                </p>
                <p className="text-xs text-charcoal-muted">{property.advisor.role}</p>

                <div className="mt-4 space-y-2 text-xs text-charcoal">
                  <a
                    href={`tel:${property.advisor.phone.replace(/[^\d+]/g, '')}`}
                    className="flex items-center gap-2 hover:text-forest transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.5} />
                    <span className="tabular-nums">{property.advisor.phone}</span>
                  </a>
                  <a
                    href={`mailto:${property.advisor.email}`}
                    className="flex items-center gap-2 hover:text-forest transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.5} />
                    <span>{property.advisor.email}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

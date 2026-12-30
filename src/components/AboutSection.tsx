import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface AboutSectionProps {
  onLearnMoreClick: () => void;
}

const STATS = [
  { value: '18+', label: 'Years of Experience' },
  { value: '420+', label: 'Properties Sold' },
  { value: '98%', label: 'Happy Clients' },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreClick }) => {
  const { ref, isVisible } = useReveal();
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="scroll-mt-24 bg-ivory py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div
          ref={ref}
          className={`reveal grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-24 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left: Large Architectural Interior Photograph */}
          <div className="relative lg:col-span-6">
            <div className="aspect-[4/5] w-full overflow-hidden bg-ivory-warm">
              <img
                src="/images/about-interior.jpg"
                alt="Double-height minimalist luxury living room with travertine fireplace and tall black-framed garden doors"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Subtle editorial caption tag */}
            <div className="mt-4 flex items-center justify-between border-t border-ivory-border pt-3 text-[0.72rem] uppercase tracking-[0.14em] text-charcoal-light">
              <span>Founded 2008 · Beverly Hills</span>
              <span>Private Advisory</span>
            </div>
          </div>

          {/* Right: Editorial Brand Story & Metrics */}
          <div className="lg:col-span-6">
            <p className="mb-4 flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-brand text-gold-dark">
              <span className="inline-block h-[1px] w-7 bg-gold" aria-hidden="true" />
              About Estately
            </p>

            <h2 className="font-serif text-[2.45rem] font-medium leading-[1.1] text-forest sm:text-[3.1rem] lg:text-[3.6rem]">
              More Than Properties. We Create Possibilities.
            </h2>

            <p className="mt-7 text-[0.98rem] leading-[1.85] text-charcoal-muted">
              Founded by architects and seasoned estate advisors, ESTATELY represents residences
              defined by clarity, natural materiality, and enduring design. We believe choosing a
              home is never purely transactional—it is the quiet art of aligning space with how you
              wish to live.
            </p>

            <p className="mt-4 text-[0.95rem] leading-[1.85] text-charcoal-muted">
              From coastal limestone villas in Montecito to sunlit loft apartments in SoHo, our
              advisors curate each opportunity personally, offering candid market insight and
              discreet representation at every stage.
            </p>

            {/* Expandable Philosophy Note */}
            {expanded && (
              <div className="mt-6 border-l-2 border-gold pl-5 py-1 text-[0.92rem] leading-[1.8] text-charcoal animate-modal-backdrop">
                <p>
                  Every listing represented by ESTATELY undergoes a 42-point architectural and
                  provenance review—verifying build quality, solar orientation, structural records,
                  and neighborhood longevity—so our clients buy with lasting conviction.
                </p>
                <button
                  type="button"
                  onClick={onLearnMoreClick}
                  className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-forest underline underline-offset-4 hover:text-gold-dark"
                >
                  Speak With Our Advisory Team
                </button>
              </div>
            )}

            {/* Editorial Key Metrics */}
            <div className="mt-11 grid grid-cols-3 gap-6 border-y border-ivory-border py-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-[2.3rem] font-medium leading-none tabular-nums text-forest sm:text-[2.85rem]">
                    {stat.value}
                  </p>
                  <p className="mt-2.5 text-[0.72rem] uppercase tracking-[0.12em] text-charcoal-muted leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="group inline-flex items-center gap-3 bg-forest px-8 py-4 text-[0.73rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-forest-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {expanded ? 'Show Less' : 'Learn More'}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

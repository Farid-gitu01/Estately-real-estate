import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface CtaSectionProps {
  onBookConsultation: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onBookConsultation }) => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-forest-dark py-28 md:py-36 lg:py-40"
    >
      <img
        src="/images/cta-architecture.jpg"
        alt="Modern architectural glass and limestone residence nestled in a quiet dark forest clearing at twilight"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(120deg, rgba(16, 43, 36, 0.88) 0%, rgba(23, 60, 50, 0.72) 55%, rgba(16, 43, 36, 0.82) 100%)',
        }}
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-[1440px] px-6 text-center md:px-10 lg:px-14 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <p className="mb-5 inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-brand text-gold">
          <span className="inline-block h-[1px] w-7 bg-gold" aria-hidden="true" />
          Private Advisory
          <span className="inline-block h-[1px] w-7 bg-gold" aria-hidden="true" />
        </p>

        <h2 className="mx-auto max-w-3xl font-serif text-[2.5rem] font-medium leading-[1.08] text-ivory sm:text-[3.35rem] lg:text-[4rem]">
          Your Next Chapter Starts With the Right Address.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-[1rem] font-light leading-relaxed text-ivory/85 md:text-[1.1rem]">
          Let our property experts help you find a place you’ll love calling home.
        </p>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onBookConsultation}
            className="group inline-flex items-center gap-3 bg-gold px-9 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-forest-dark transition-all duration-300 hover:bg-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
          >
            Book a Consultation
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.6}
            />
          </button>
        </div>
      </div>
    </section>
  );
};

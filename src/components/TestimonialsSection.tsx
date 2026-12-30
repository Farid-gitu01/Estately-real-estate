import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/properties';
import { useReveal } from '../hooks/useReveal';

export const TestimonialsSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="testimonials" className="bg-white py-20 md:py-28 lg:py-32">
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
              Client Perspectives
            </p>
            <h2 className="font-serif text-[2.4rem] font-medium leading-[1.1] text-forest sm:text-[3rem] lg:text-[3.4rem]">
              What Our Clients Say.
            </h2>
          </div>

          <p className="max-w-sm text-[0.88rem] leading-relaxed text-charcoal-muted">
            Discreet representation measured by lasting relationships across coastal estates and
            urban residences.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between border-b border-ivory-border pb-10 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10 last:border-0 last:pb-0 last:pr-0"
            >
              <div>
                {/* Rating Stars */}
                <div
                  className="flex items-center gap-1"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-gold text-gold"
                      strokeWidth={1.2}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-6 font-serif text-[1.42rem] italic font-normal leading-[1.55] text-charcoal">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-8 border-t border-ivory-border pt-5">
                <p className="font-serif text-[1.3rem] font-medium text-forest">{item.name}</p>
                <p className="mt-0.5 text-[0.78rem] text-charcoal-muted">{item.designation}</p>
                <p className="mt-2 text-[0.68rem] uppercase tracking-[0.16em] text-gold-dark">
                  {item.residence}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

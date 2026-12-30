import React from 'react';
import { Award, Compass, FileCheck2, ShieldCheck } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const SERVICES = [
  {
    number: '01',
    icon: ShieldCheck,
    title: 'Verified Property Listings',
    description:
      'Every estate in our portfolio undergoes thorough title, architectural provenance, and structural verification before it is ever presented.',
  },
  {
    number: '02',
    icon: Award,
    title: 'Expert Real Estate Consultants',
    description:
      'Senior advisors with decades of luxury transaction experience guide negotiations, valuations, and discreet off-market acquisitions.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Personalized Property Recommendations',
    description:
      'We listen closely to how you live, tailoring private previews around light, privacy, neighborhood cadence, and long-term value.',
  },
  {
    number: '04',
    icon: FileCheck2,
    title: 'Transparent Buying Process',
    description:
      'Clear timelines, candid market comparables, and meticulous closing coordination ensure complete confidence from inquiry to key handover.',
  },
];

export const ServicesSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="services" className="scroll-mt-24 bg-ivory py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div
          ref={ref}
          className={`reveal max-w-2xl ${isVisible ? 'is-visible' : ''}`}
        >
          <p className="mb-3 flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-brand text-gold-dark">
            <span className="inline-block h-[1px] w-7 bg-gold" aria-hidden="true" />
            Why Choose Us
          </p>
          <h2 className="font-serif text-[2.4rem] font-medium leading-[1.1] text-forest sm:text-[3rem] lg:text-[3.45rem]">
            A Better Way to Find Your Next Property.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                className="group flex flex-col border-t border-forest/20 pt-8 transition-colors duration-300 hover:border-gold"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-7 w-7 text-forest transition-colors duration-300 group-hover:text-gold-dark"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <span className="font-serif text-lg tabular-nums text-gold-dark/80">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-[1.7rem] font-medium leading-[1.18] text-forest">
                  {service.title}
                </h3>

                <p className="mt-4 text-[0.9rem] leading-[1.75] text-charcoal-muted">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

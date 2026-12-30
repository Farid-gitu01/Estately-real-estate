import React, { useState } from 'react';
import { ArrowRight, Check, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { CONTACT_INFO, PROPERTY_CATEGORIES } from '../data/properties';
import { PropertyType } from '../types/property';

interface FooterProps {
  onSelectCategory: (type: PropertyType) => void;
  onBookConsultation: () => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onBookConsultation }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setErrorMsg('');
    setEmail('');
  };

  return (
    <footer className="bg-forest text-ivory">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-24 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.85fr_0.95fr_1.2fr]">
          {/* Brand Column */}
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-xs text-[0.88rem] leading-[1.8] text-ivory/75">
              Curating architecturally significant homes, coastal estates, and refined urban
              residences for discerning buyers since 2008.
            </p>

            {/* Social Media */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onBookConsultation();
                }}
                aria-label="ESTATELY on Instagram"
                className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onBookConsultation();
                }}
                aria-label="ESTATELY on LinkedIn"
                className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email ESTATELY"
                className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">
              Navigation
            </h3>
            <ul className="mt-6 space-y-3.5 text-[0.88rem]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-ivory/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div>
            <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">
              Categories
            </h3>
            <ul className="mt-6 space-y-3.5 text-[0.88rem]">
              {PROPERTY_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.type)}
                    className="text-left text-ivory/80 transition-colors hover:text-gold"
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Journal Subscription */}
          <div>
            <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">
              Contact
            </h3>
            <ul className="mt-6 space-y-3.5 text-[0.86rem] text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
                  <span className="tabular-nums">{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.5} />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>

            <form onSubmit={handleNewsletterSubmit} className="mt-8" noValidate>
              <label
                htmlFor="footer-newsletter"
                className="block text-[0.68rem] uppercase tracking-[0.16em] text-ivory/65"
              >
                Receive Off-Market Releases
              </label>
              <div className="mt-2.5 flex border-b border-ivory/30 pb-2 focus-within:border-gold transition-colors">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Your email address"
                  className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to off-market releases"
                  className="pl-3 text-gold transition-transform hover:translate-x-1"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
              {status === 'error' && (
                <p className="mt-2 text-xs text-gold-light" role="alert">
                  {errorMsg}
                </p>
              )}
              {status === 'success' && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-gold" role="status">
                  <Check className="h-3.5 w-3.5" />
                  Thank you — you’re subscribed to private releases.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-[0.76rem] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ESTATELY. All rights reserved.</p>
          <p className="tracking-[0.06em]">{CONTACT_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
};

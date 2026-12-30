import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { CONTACT_INFO } from '../data/properties';

interface NavbarProps {
  onExploreClick: () => void;
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onExploreClick, onBookClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { id: link.href.slice(1), top: Infinity };
        return {
          id: link.href.slice(1),
          top: Math.abs(el.getBoundingClientRect().top - 120),
        };
      });
      const current = offsets.reduce((prev, curr) => (curr.top < prev.top ? curr : prev));
      if (window.scrollY < 200) {
        setActiveSection('home');
      } else {
        setActiveSection(current.id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md border-b border-ivory-border py-4 shadow-[0_6px_24px_-12px_rgba(23,60,50,0.12)]'
            : 'bg-gradient-to-b from-forest-dark/70 via-forest-dark/30 to-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Left: Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            aria-label="ESTATELY — Home"
          >
            <Logo variant={scrolled ? 'dark' : 'light'} />
          </a>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 xl:gap-10"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative text-[0.78rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                    scrolled
                      ? isActive
                        ? 'text-forest'
                        : 'text-charcoal-muted hover:text-forest'
                      : isActive
                        ? 'text-ivory'
                        : 'text-ivory/80 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[1px] bg-gold transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Phone & Explore CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href={CONTACT_INFO.phoneHref}
              className={`inline-flex items-center gap-2 text-[0.8rem] font-medium tracking-[0.04em] transition-colors duration-300 ${
                scrolled
                  ? 'text-charcoal hover:text-forest'
                  : 'text-ivory/90 hover:text-white'
              }`}
            >
              <Phone className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
              <span className="tabular-nums">{CONTACT_INFO.phone}</span>
            </a>

            <button
              type="button"
              onClick={onExploreClick}
              className={`px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                scrolled
                  ? 'bg-forest text-ivory hover:bg-forest-dark'
                  : 'border border-ivory/60 bg-forest-dark/30 text-ivory backdrop-blur-sm hover:border-gold hover:bg-gold hover:text-forest-dark'
              }`}
            >
              Explore Properties
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className={`inline-flex lg:hidden items-center justify-center p-2 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
              scrolled ? 'text-forest' : 'text-ivory'
            }`}
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="fixed inset-0 bg-forest-dark/60 backdrop-blur-sm animate-modal-backdrop"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 flex w-full max-w-sm flex-col justify-between bg-ivory px-8 py-7 shadow-modal">
            <div>
              <div className="flex items-center justify-between border-b border-ivory-border pb-6">
                <Logo variant="dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-charcoal hover:text-forest focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-10 flex flex-col gap-6" aria-label="Mobile links">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="font-serif text-[1.85rem] leading-tight text-forest transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-4 border-t border-ivory-border pt-6">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 text-sm font-medium text-charcoal hover:text-forest"
              >
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.5} />
                <span className="tabular-nums">{CONTACT_INFO.phone}</span>
              </a>

              <div className="grid grid-cols-1 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onExploreClick();
                  }}
                  className="w-full bg-forest px-5 py-3.5 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-dark"
                >
                  Explore Properties
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="w-full border border-forest px-5 py-3.5 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:bg-ivory-warm"
                >
                  Schedule a Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

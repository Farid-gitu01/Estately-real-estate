import { Property, PropertyCategory, Testimonial } from '../types/property';

export const CONTACT_INFO = {
  phone: '+1 (310) 555-0194',
  phoneHref: 'tel:+13105550194',
  email: 'advisory@estately.com',
  address: '420 North Canon Drive, Suite 300, Beverly Hills, CA 90210',
  hours: 'Mon – Sat · 9:00 AM – 6:30 PM PST',
};

export const PROPERTIES: Property[] = [
  {
    id: 'villa-serenita',
    name: 'Villa Serenita',
    location: 'Montecito, California',
    neighborhood: 'Golden Quadrangle',
    price: 8950000,
    priceFormatted: '$8,950,000',
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 6240,
    areaFormatted: '6,240 sq ft',
    type: 'Luxury Villa',
    featured: true,
    status: 'Exclusive',
    yearBuilt: 2023,
    lotSize: '1.8 Acres',
    image: '/images/prop-villa-serenita.jpg',
    gallery: [
      '/images/prop-villa-serenita.jpg',
      '/images/about-interior.jpg',
      '/images/cat-villas.jpg',
    ],
    summary:
      'Hand-troweled lime plaster estate framed by mature olive groves, bronze steel glazing, and a serene limestone lap pool.',
    description:
      'Set behind private cypress hedges in Montecito’s storied Golden Quadrangle, Villa Serenita reinterprets classic Mediterranean proportion through a restrained modern lens. Hand-finished plaster walls, natural cedar soffits, and floor-to-ceiling bronze doors open effortlessly onto sunlit limestone terraces and a 65-foot saltwater pool.',
    highlights: [
      '65-foot heated saltwater limestone lap pool & spa',
      'Chef’s kitchen with honed Pietra Grey marble island & scullery',
      'Primary wing with private olive terrace & dual dressing rooms',
      'Detached guest casita, temperature-controlled wine room & screening lounge',
    ],
    advisor: {
      name: 'Claire Bennett',
      role: 'Senior Estates Director',
      phone: '+1 (805) 555-0142',
      email: 'c.bennett@estately.com',
    },
  },
  {
    id: 'the-mercer-residence',
    name: 'The Mercer Residence',
    location: 'New York, New York',
    neighborhood: 'SoHo Historic District',
    price: 4250000,
    priceFormatted: '$4,250,000',
    bedrooms: 3,
    bathrooms: 3.5,
    areaSqFt: 3120,
    areaFormatted: '3,120 sq ft',
    type: 'Modern Apartment',
    featured: true,
    status: 'New Listing',
    yearBuilt: 2021,
    image: '/images/prop-mercer-apt.jpg',
    gallery: [
      '/images/prop-mercer-apt.jpg',
      '/images/cat-apartments.jpg',
      '/images/about-interior.jpg',
    ],
    summary:
      'Full-floor loft residence offering quiet limewash interiors, European white oak herringbone floors, and leafy park exposures.',
    description:
      'Occupying an entire floor inside a discreet boutique building, The Mercer Residence marries historic Manhattan scale with museum-grade minimalism. Eleven-foot ceilings, custom steel casement windows, and warm natural stone finishes create an unexpectedly calm sanctuary above the city.',
    highlights: [
      'Direct keyed elevator entry opening to a gallery foyer',
      'Wide-plank European white oak herringbone flooring throughout',
      'Bespoke brushed brass & smoked oak kitchen with Gaggenau appliances',
      '24-hour discreet concierge, private fitness suite & cellar storage',
    ],
    advisor: {
      name: 'Julian Mercer',
      role: 'Managing Partner, Urban Estates',
      phone: '+1 (212) 555-0188',
      email: 'j.mercer@estately.com',
    },
  },
  {
    id: 'aurelia-sky-penthouse',
    name: 'Aurelia Sky Penthouse',
    location: 'San Francisco, California',
    neighborhood: 'Pacific Heights',
    price: 11400000,
    priceFormatted: '$11,400,000',
    bedrooms: 4,
    bathrooms: 4.5,
    areaSqFt: 4850,
    areaFormatted: '4,850 sq ft',
    type: 'Premium Penthouse',
    featured: true,
    status: 'Exclusive',
    yearBuilt: 2024,
    image: '/images/prop-aurelia-penthouse.jpg',
    gallery: [
      '/images/prop-aurelia-penthouse.jpg',
      '/images/cat-penthouses.jpg',
      '/images/cta-architecture.jpg',
    ],
    summary:
      'Panoramic crowning penthouse with honed dark marble fireplace, walnut millwork, and wrap-around planted stone terrace.',
    description:
      'Crowning the highest crest of Pacific Heights, Aurelia Sky Penthouse commands unobstructed 270-degree views stretching across the skyline and distant hills. Designed with quiet precision, the residence balances sculptural dark marble, bespoke walnut cabinetry, and expansive glass walls leading directly to a private landscaped sky terrace.',
    highlights: [
      '1,400 sq ft private landscaped wrap-around terrace with outdoor hearth',
      'Floor-to-ceiling acoustic low-iron glass walls on three exposures',
      'Honed Nero Marquina fireplace and integrated lighting scenes',
      'Three enclosed EV parking bays and private elevator vestibule',
    ],
    advisor: {
      name: 'Sophia Alverez',
      role: 'Director, Private Penthouses',
      phone: '+1 (415) 555-0167',
      email: 's.alverez@estately.com',
    },
  },
  {
    id: 'briarwood-house',
    name: 'Briarwood House',
    location: 'Bellevue, Washington',
    neighborhood: 'Meydenbauer Bay',
    price: 3680000,
    priceFormatted: '$3,680,000',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 4180,
    areaFormatted: '4,180 sq ft',
    type: 'Residential Home',
    featured: true,
    status: 'New Listing',
    yearBuilt: 2022,
    lotSize: '0.72 Acres',
    image: '/images/prop-briarwood-home.jpg',
    gallery: [
      '/images/prop-briarwood-home.jpg',
      '/images/cat-homes.jpg',
      '/images/about-interior.jpg',
    ],
    summary:
      'Architectural cedar and board-formed concrete home tucked privately among mature evergreen trees and native moss gardens.',
    description:
      'Conceived to age gracefully with the Pacific Northwest landscape, Briarwood House pairs board-formed concrete grounding with warm vertical western red cedar and crisp pale plaster volumes. Every room frames quiet woodland vistas while delivering effortless contemporary family living.',
    highlights: [
      'Passive solar orientation with radiant heated polished concrete floors',
      'Double-height great room with custom hearth & cedar acoustic ceiling',
      'Native evergreen garden designed for year-round privacy',
      'Integrated home office pavilion & mudroom with dog wash',
    ],
    advisor: {
      name: 'David Lindholm',
      role: 'Architectural Property Advisor',
      phone: '+1 (206) 555-0129',
      email: 'd.lindholm@estately.com',
    },
  },
  {
    id: 'cypress-court-villa',
    name: 'Cypress Court Villa',
    location: 'Santa Barbara, California',
    neighborhood: 'Hope Ranch',
    price: 6750000,
    priceFormatted: '$6,750,000',
    bedrooms: 5,
    bathrooms: 5.5,
    areaSqFt: 5490,
    areaFormatted: '5,490 sq ft',
    type: 'Luxury Villa',
    featured: false,
    status: 'Private Collection',
    yearBuilt: 2020,
    lotSize: '2.1 Acres',
    image: '/images/cat-villas.jpg',
    gallery: ['/images/cat-villas.jpg', '/images/prop-villa-serenita.jpg'],
    summary:
      'Hillside limestone colonnade villa oriented toward sweeping coastal valleys, tranquil courtyards, and golden afternoon light.',
    description:
      'Positioned above Hope Ranch with far-reaching valley and ocean glimpses, Cypress Court Villa embraces timeless indoor-outdoor calm. Deep shaded colonnades frame a mirror-still pool and courtyard garden irrigated with reclaimed rainwater.',
    highlights: [
      'Architectural limestone colonnade overlooking private canyon views',
      'Private beach access rights & equestrian trail adjacency',
      'Separate garden studio ideal for wellness or art collection',
      'Full solar roof array with battery storage',
    ],
    advisor: {
      name: 'Claire Bennett',
      role: 'Senior Estates Director',
      phone: '+1 (805) 555-0142',
      email: 'c.bennett@estately.com',
    },
  },
  {
    id: 'atelier-park-suite',
    name: 'Atelier Park Suite',
    location: 'Boston, Massachusetts',
    neighborhood: 'Back Bay',
    price: 1890000,
    priceFormatted: '$1,890,000',
    bedrooms: 2,
    bathrooms: 2.5,
    areaSqFt: 1960,
    areaFormatted: '1,960 sq ft',
    type: 'Modern Apartment',
    featured: false,
    status: 'Private Collection',
    yearBuilt: 2023,
    image: '/images/cat-apartments.jpg',
    gallery: ['/images/cat-apartments.jpg', '/images/prop-mercer-apt.jpg'],
    summary:
      'Refined sunlit residence featuring arched plaster portals, brushed bronze mullions, and bespoke pale oak cabinetry.',
    description:
      'A masterclass in calm urban proportion, Atelier Park Suite sits steps from the Commonwealth Avenue Mall. Soft arched transitions, warm natural plaster walls, and a private Juliet balcony bring timeless European poise to Back Bay living.',
    highlights: [
      'Custom arched plaster millwork & sunlit corner living salon',
      'Pale oak kitchen cabinetry with integrated stone counters',
      'Private south-facing terrace overlooking mature canopy trees',
      'Valet garage access & boutique resident library lounge',
    ],
    advisor: {
      name: 'Julian Mercer',
      role: 'Managing Partner, Urban Estates',
      phone: '+1 (212) 555-0188',
      email: 'j.mercer@estately.com',
    },
  },
];

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  {
    id: 'luxury-villas',
    title: 'Luxury Villas',
    type: 'Luxury Villa',
    subtitle: 'Private sanctuaries framed by enduring architecture and serene grounds.',
    image: '/images/cat-villas.jpg',
  },
  {
    id: 'modern-apartments',
    title: 'Modern Apartments',
    type: 'Modern Apartment',
    subtitle: 'Refined urban residences uniting quiet materiality with central addresses.',
    image: '/images/cat-apartments.jpg',
  },
  {
    id: 'premium-penthouses',
    title: 'Premium Penthouses',
    type: 'Premium Penthouse',
    subtitle: 'Crowning sky residences with expansive terraces and uninterrupted horizons.',
    image: '/images/cat-penthouses.jpg',
  },
  {
    id: 'residential-homes',
    title: 'Residential Homes',
    type: 'Residential Home',
    subtitle: 'Thoughtfully proportioned family homes built to anchor generations.',
    image: '/images/cat-homes.jpg',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'eleanor-vance',
    name: 'Eleanor Vance',
    designation: 'Managing Partner, Vance Capital',
    quote:
      'Estately understood the nuance of what we wanted before we could even articulate it. Within three weeks they introduced us to an off-market villa in Montecito that felt unmistakably ours from the very first morning walkthrough.',
    rating: 5,
    residence: 'Montecito Villa Acquisition',
  },
  {
    id: 'marcus-chen',
    name: 'Marcus Chen',
    designation: 'Principal Architect, Chen & Partners',
    quote:
      'As an architect, I am exacting about light, material integrity, and proportion. Estately is the rare advisory that curates homes with genuine architectural merit and approaches every negotiation with quiet precision.',
    rating: 5,
    residence: 'Pacific Heights Penthouse',
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    designation: 'Founder & Private Art Collector',
    quote:
      'From initial market analysis to final closing paperwork, the process remained calm, transparent, and deeply personal. There was never pressure—only thoughtful guidance anchored by verifiable insight.',
    rating: 5,
    residence: 'SoHo Loft Residence',
  },
];

export const LOCATIONS = Array.from(new Set(PROPERTIES.map((p) => p.location))).sort();

export const PRICE_RANGE_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'Any Price Range' },
  { value: 'under-2m', label: 'Under $2M' },
  { value: '2m-5m', label: '$2M – $5M' },
  { value: '5m-10m', label: '$5M – $10M' },
  { value: 'over-10m', label: '$10M+' },
];

export function matchesPriceRange(price: number, range: string): boolean {
  switch (range) {
    case 'under-2m':
      return price < 2_000_000;
    case '2m-5m':
      return price >= 2_000_000 && price < 5_000_000;
    case '5m-10m':
      return price >= 5_000_000 && price <= 10_000_000;
    case 'over-10m':
      return price > 10_000_000;
    default:
      return true;
  }
}

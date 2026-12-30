export type PropertyType =
  | 'Luxury Villa'
  | 'Modern Apartment'
  | 'Premium Penthouse'
  | 'Residential Home';

export type PriceRangeKey = 'all' | 'under-2m' | '2m-5m' | '5m-10m' | 'over-10m';

export interface PropertyAdvisor {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  neighborhood: string;
  price: number;
  priceFormatted: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  areaFormatted: string;
  type: PropertyType;
  featured: boolean;
  status: 'Exclusive' | 'New Listing' | 'Private Collection';
  yearBuilt: number;
  lotSize?: string;
  image: string;
  gallery: string[];
  summary: string;
  description: string;
  highlights: string[];
  advisor: PropertyAdvisor;
}

export interface PropertyCategory {
  id: string;
  title: string;
  type: PropertyType;
  subtitle: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  quote: string;
  rating: number;
  residence: string;
}

export interface SearchFilters {
  location: string;
  propertyType: PropertyType | 'all';
  priceRange: PriceRangeKey;
}

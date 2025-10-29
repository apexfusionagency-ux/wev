export interface Cta {
  text: string;
  link: string;
}

export interface HeroConfig {
  title: string[];
  subtitle: string;
  cta1: Cta;
  cta2: Cta;
  engagementMessage: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface AboutConfig {
  text: string;
  imageUrl: string;
}

export interface Stat {
  value: number;
  label: string;
  suffix: string;
}

export interface Review {
  name: string;
  rating: number;
  testimonial: string;
}

export interface BookingConfig {
  title: string;
  cta: Cta;
}

export interface Socials {
  linkedin: string;
  instagram: string;
  twitter: string;
  youtube: string;
}

export interface ContactConfig {
  phone: string;
  email: string;
  address: string;
  socials: Socials;
}

export interface FooterLink {
  text: string;
  link: string;
}

export interface FooterConfig {
  copyright: string;
  links: FooterLink[];
}

export interface AppConfig {
  agencyName: string;
  hero: HeroConfig;
  services: Service[];
  about: AboutConfig;
  stats: Stat[];
  reviews: Review[];
  booking: BookingConfig;
  contact: ContactConfig;
  footer: FooterConfig;
}

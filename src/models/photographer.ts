export type SocialIconType = 'behance' | 'instagram' | 'linkedin';

export interface NavLink {
  href?: string;
  id: string;
  label: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface SocialLink {
  icon: SocialIconType;
  id: string;
  label: string;
  url: string;
}

export interface PhotographerProfile {
  bio: string;
  email: string;
  location: string;
  name: string;
  portrait: string;
  stats: Stat[];
  tagline: string;
}

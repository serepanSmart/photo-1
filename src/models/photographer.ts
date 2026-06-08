export interface NavLink {
  id: string;
  label: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface SocialLink {
  icon: string;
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

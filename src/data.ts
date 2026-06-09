import type {
  GalleryFilter,
  GalleryItem,
  NavLink,
  PhotographerProfile,
  PricingTier,
  ProjectType,
  SocialLink,
} from '@/models';

// ─── Photographer ────────────────────────────

export const PROFILE: PhotographerProfile = {
  bio: `I believe every photograph is a quiet conversation between light and
    shadow, between the seen and the unseen. With over a decade behind the
    lens, I chase those fleeting instants that words can never quite
    capture — a glance, a shaft of afternoon sun, the stillness before
    a storm breaks.`,
  email: 'hello@elenavasquez.photo',
  location: 'Barcelona, Spain',
  name: 'Elena Vasquez',
  portrait: 'https://picsum.photos/seed/ev-portrait/600/800',
  stats: [
    { label: 'Years', value: '12+' },
    { label: 'Projects', value: '340+' },
    { label: 'Countries', value: '22' },
  ],
  tagline: 'Capturing light. Crafting stories.',
};

// ─── Navigation ──────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { href: '/pricing', id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

// ─── Social ──────────────────────────────────

export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: 'instagram',
    id: 'instagram',
    label: 'Instagram',
    url: 'https://instagram.com',
  },
  {
    icon: 'behance',
    id: 'behance',
    label: 'Behance',
    url: 'https://behance.net',
  },
  {
    icon: 'linkedin',
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com',
  },
];

// ─── Gallery ─────────────────────────────────

export const GALLERY_FILTERS: GalleryFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'portrait', label: 'Portrait' },
  { id: 'landscape', label: 'Landscape' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'street', label: 'Street' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    alt: 'Woman bathed in golden hour light',
    category: 'portrait',
    height: 800,
    id: 'g1',
    src: 'https://picsum.photos/seed/g1p/600/800',
    title: 'Golden Hour',
    width: 600,
  },
  {
    alt: 'Misty mountain ridge at dawn',
    category: 'landscape',
    height: 450,
    id: 'g2',
    src: 'https://picsum.photos/seed/g2l/700/450',
    title: 'Ridgeline',
    width: 700,
  },
  {
    alt: 'Bride and groom in soft light',
    category: 'wedding',
    height: 750,
    id: 'g3',
    src: 'https://picsum.photos/seed/g3w/500/750',
    title: 'First Light',
    width: 500,
  },
  {
    alt: 'Urban silhouette at dusk',
    category: 'street',
    height: 430,
    id: 'g4',
    src: 'https://picsum.photos/seed/g4s/650/430',
    title: 'Dusk City',
    width: 650,
  },
  {
    alt: 'Close portrait with dramatic shadow',
    category: 'portrait',
    height: 820,
    id: 'g5',
    src: 'https://picsum.photos/seed/g5p/580/820',
    title: 'Chiaroscuro',
    width: 580,
  },
  {
    alt: 'Autumn forest path',
    category: 'landscape',
    height: 460,
    id: 'g6',
    src: 'https://picsum.photos/seed/g6l/680/460',
    title: 'October Trail',
    width: 680,
  },
  {
    alt: 'Wedding detail — ring on flowers',
    category: 'wedding',
    height: 600,
    id: 'g7',
    src: 'https://picsum.photos/seed/g7w/600/600',
    title: 'Promise',
    width: 600,
  },
  {
    alt: 'Narrow alley in old town',
    category: 'street',
    height: 780,
    id: 'g8',
    src: 'https://picsum.photos/seed/g8s/520/780',
    title: 'Old Quarter',
    width: 520,
  },
  {
    alt: 'Outdoor portrait against bloom',
    category: 'portrait',
    height: 760,
    id: 'g9',
    src: 'https://picsum.photos/seed/g9p/570/760',
    title: 'Spring Study',
    width: 570,
  },
  {
    alt: 'Ocean horizon at golden hour',
    category: 'landscape',
    height: 440,
    id: 'g10',
    src: 'https://picsum.photos/seed/g10l/720/440',
    title: 'Endless Sea',
    width: 720,
  },
  {
    alt: 'Couple first dance, bokeh lights',
    category: 'wedding',
    height: 700,
    id: 'g11',
    src: 'https://picsum.photos/seed/g11w/560/700',
    title: 'First Dance',
    width: 560,
  },
  {
    alt: 'Commuters in motion blur',
    category: 'street',
    height: 450,
    id: 'g12',
    src: 'https://picsum.photos/seed/g12s/660/450',
    title: 'Rush',
    width: 660,
  },
];

// ─── Pricing ─────────────────────────────────

export const PRICING_TIERS: PricingTier[] = [
  {
    cta: 'Book a Session',
    description: 'Ideal for individual portraits and intimate moments.',
    features: [
      '2-hour session',
      '30 curated edits',
      'Online gallery (30 days)',
      'Personal print release',
    ],
    id: 'essential',
    name: 'Essential',
    price: '€350',
    priceNote: 'per session',
  },
  {
    cta: 'Book a Session',
    description: 'For couples, families, and personal branding shoots.',
    features: [
      'Half-day session (4h)',
      '80 curated edits',
      'Online gallery (90 days)',
      'Full print release',
      '2 location changes',
      'Style consultation',
    ],
    featured: true,
    id: 'signature',
    name: 'Signature',
    price: '€750',
    priceNote: 'per session',
  },
  {
    cta: 'Get in Touch',
    description: 'Tailored for weddings, editorial, and commercial work.',
    features: [
      'Full-day coverage',
      'Unlimited edited images',
      'Premium album design',
      'Commercial licence',
      'Second shooter included',
      'Rush delivery available',
    ],
    id: 'bespoke',
    name: 'Bespoke',
    price: 'Custom',
  },
];

// ─── Contact ─────────────────────────────────

export const PROJECT_TYPES: { label: string; value: ProjectType }[] = [
  { label: 'Portrait session', value: 'portrait' },
  { label: 'Wedding', value: 'wedding' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Landscape / travel', value: 'landscape' },
  { label: 'Other', value: 'other' },
];

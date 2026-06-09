export interface PricingTier {
  cta: string;
  description: string;
  features: string[];
  id: string;
  name: string;
  price: string;
  featured?: boolean;
  priceNote?: string;
}

export type GalleryCategory =
  | 'all'
  | 'landscape'
  | 'portrait'
  | 'street'
  | 'wedding';

export interface GalleryItem {
  alt: string;
  category: Exclude<GalleryCategory, 'all'>;
  height: number;
  id: string;
  src: string;
  title: string;
  width: number;
}

export interface GalleryFilter {
  id: GalleryCategory;
  label: string;
}

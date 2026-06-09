// Future: Contentful / Sanity / Strapi for gallery and blog content

import type { GalleryItem } from '@/models';

export interface BlogPost {
  excerpt: string;
  id: string;
  publishedAt: string;
  slug: string;
  title: string;
}

export interface CmsService {
  getBlogPosts: () => Promise<BlogPost[]>;
  getGallery: () => Promise<GalleryItem[]>;
}

const stub: CmsService = {
  getBlogPosts: () => Promise.resolve([]),
  getGallery: () => Promise.resolve([]),
};

export const cmsService: CmsService = stub;

export type ProjectType =
  | 'commercial'
  | 'landscape'
  | 'other'
  | 'portrait'
  | 'wedding';

export interface ContactFormData {
  email: string;
  message: string;
  name: string;
  projectType: ProjectType;
}

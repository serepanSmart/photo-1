import type { ContactFormData } from '@/models';

export interface ContactService {
  submit: (data: ContactFormData) => Promise<void>;
}

const stub: ContactService = {
  submit: async (data) => {
    // Replace with Formspree, Resend, or custom API
    console.warn('ContactService.submit not yet implemented', data);
  },
};

export const contactService: ContactService = stub;

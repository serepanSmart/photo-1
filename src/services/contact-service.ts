import type { ContactFormData } from '@/models';

export interface ContactService {
  submit: (data: ContactFormData) => Promise<void>;
}

const stub: ContactService = {
  submit: (data) => {
    console.warn('ContactService.submit not yet implemented', data);
    return Promise.resolve();
  },
};

export const contactService: ContactService = stub;

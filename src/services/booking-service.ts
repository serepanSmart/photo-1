// Future: Calendar availability, session booking, payment

export interface BookingSlot {
  available: boolean;
  datetime: string;
  id: string;
}

export interface BookingRequest {
  datetime: string;
  email: string;
  name: string;
  sessionType: string;
}

export interface BookingService {
  book: (request: BookingRequest) => Promise<{ confirmationId: string }>;
  getAvailability: (month: string) => Promise<BookingSlot[]>;
}

const stub: BookingService = {
  book: async (_request) => ({ confirmationId: '' }),
  getAvailability: async (_month) => [],
};

export const bookingService: BookingService = stub;

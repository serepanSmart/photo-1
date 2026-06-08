// Future: event tracking (Plausible, PostHog, GA4, etc.)

export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, unknown>;
}

export interface AnalyticsService {
  track: (event: AnalyticsEvent) => void;
}

const stub: AnalyticsService = {
  track: (_event) => undefined,
};

export const analyticsService: AnalyticsService = stub;

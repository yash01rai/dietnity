export type AnalyticsEvent =
  | 'quiz_started'
  | 'question_answered'
  | 'quiz_completed'
  | 'result_viewed'
  | 'result_shared'
  | 'result_downloaded'

/**
 * Track an analytics event. Currently logs to console.
 * Swap console.log for PostHog/Mixpanel/Vercel Analytics in Phase 2.
 */
export function track(event: AnalyticsEvent, props?: Record<string, unknown>): void {
  if (typeof window !== 'undefined') {
    console.log('[analytics]', event, props)
    // TODO Phase 2: posthog.capture(event, props)
  }
}

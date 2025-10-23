/**
 * Rate Limiting Utility
 * Prevents abuse by limiting requests per user/IP
 */

interface RateLimitConfig {
  max: number      // Maximum requests
  window: number   // Time window in seconds
}

interface RateLimitStore {
  [key: string]: {
    count: number
    resetAt: number
  }
}

const RATE_LIMITS: Record<string, RateLimitConfig> = {
  'match-requests': { max: 50, window: 3600 },    // 50 matches viewed per hour
  'pod-sessions': { max: 5, window: 86400 },      // 5 pods scheduled per day
  'profile-updates': { max: 10, window: 3600 },   // 10 profile edits per hour
  'api-calls': { max: 100, window: 60 },          // 100 API calls per minute
  'auth-attempts': { max: 5, window: 900 },       // 5 login attempts per 15 minutes
  'report-user': { max: 3, window: 86400 },       // 3 reports per day
}

// In-memory store (use Redis in production)
const store: RateLimitStore = {}

export class RateLimiter {
  /**
   * Check if request should be rate limited
   */
  static async check(
    identifier: string, // user ID or IP address
    limitType: keyof typeof RATE_LIMITS
  ): Promise<{ allowed: boolean; limit: number; remaining: number; resetAt: number }> {
    const config = RATE_LIMITS[limitType]
    if (!config) {
      throw new Error(`Unknown rate limit type: ${limitType}`)
    }

    const key = `${limitType}:${identifier}`
    const now = Date.now()
    const windowMs = config.window * 1000

    // Get or create rate limit entry
    let entry = store[key]

    if (!entry || now > entry.resetAt) {
      // Create new window
      entry = {
        count: 0,
        resetAt: now + windowMs,
      }
      store[key] = entry
    }

    // Increment count
    entry.count++

    const allowed = entry.count <= config.max
    const remaining = Math.max(0, config.max - entry.count)

    return {
      allowed,
      limit: config.max,
      remaining,
      resetAt: entry.resetAt,
    }
  }

  /**
   * Reset rate limit for a specific identifier
   */
  static reset(identifier: string, limitType: keyof typeof RATE_LIMITS): void {
    const key = `${limitType}:${identifier}`
    delete store[key]
  }

  /**
   * Clean up expired entries (call periodically)
   */
  static cleanup(): void {
    const now = Date.now()
    Object.keys(store).forEach(key => {
      if (now > store[key]!.resetAt) {
        delete store[key]
      }
    })
  }
}

// Cleanup expired entries every 5 minutes
if (typeof window === 'undefined') {
  setInterval(() => {
    RateLimiter.cleanup()
  }, 5 * 60 * 1000)
}

/**
 * Middleware helper for API routes
 */
export async function withRateLimit(
  identifier: string,
  limitType: keyof typeof RATE_LIMITS,
  handler: () => Promise<Response>
): Promise<Response> {
  const result = await RateLimiter.check(identifier, limitType)

  if (!result.allowed) {
    return Response.json(
      {
        error: 'Too many requests. Please try again later.',
        resetAt: new Date(result.resetAt).toISOString(),
      },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': result.limit.toString(),
          'X-RateLimit-Remaining': result.remaining.toString(),
          'X-RateLimit-Reset': result.resetAt.toString(),
          'Retry-After': Math.ceil((result.resetAt - Date.now()) / 1000).toString(),
        },
      }
    )
  }

  const response = await handler()

  // Add rate limit headers to successful responses
  response.headers.set('X-RateLimit-Limit', result.limit.toString())
  response.headers.set('X-RateLimit-Remaining', result.remaining.toString())
  response.headers.set('X-RateLimit-Reset', result.resetAt.toString())

  return response
}

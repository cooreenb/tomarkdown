import { LRUCache } from 'lru-cache'
import { NextRequest } from 'next/server'

const rateLimitCache = new LRUCache<string, number[]>({
  max: 500,
  ttl: 1000 * 60 * 15,
})

const RATE_LIMIT_WINDOW = 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 10

export function getRateLimitKey(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : req.headers.get('x-real-ip') || 'unknown'
  return ip
}

export function checkRateLimit(key: string): boolean {
  const now = Date.now()
  const requests = rateLimitCache.get(key) || []
  const recentRequests = requests.filter(time => now - time < RATE_LIMIT_WINDOW)
  
  if (recentRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
    return false
  }
  
  recentRequests.push(now)
  rateLimitCache.set(key, recentRequests)
  return true
}

export function clearRateLimitCache() {
  rateLimitCache.clear()
}

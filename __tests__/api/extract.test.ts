/**
 * @jest-environment node
 */
import { POST } from '@/app/api/extract/route'
import { clearRateLimitCache } from '@/lib/rateLimit'
import { NextRequest } from 'next/server'

global.fetch = jest.fn()

const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>

function createMockRequest(body: any, headers: Record<string, string> = {}): NextRequest {
  return {
    json: async () => body,
    headers: new Headers(headers),
  } as unknown as NextRequest
}

describe('/api/extract', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    clearRateLimitCache()
  })

  describe('URL validation', () => {
    it('should return 400 when URL is missing', async () => {
      const req = createMockRequest({})
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('URL is required')
    })

    it('should return 400 when URL is not a string', async () => {
      const req = createMockRequest({ url: 123 })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('URL is required')
    })

    it('should return 400 for invalid URL format', async () => {
      const req = createMockRequest({ url: 'not-a-url' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('Invalid URL')
    })

    it('should return 400 for unsupported protocol', async () => {
      const req = createMockRequest({ url: 'ftp://example.com' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('HTTP and HTTPS')
    })
  })

  describe('Content fetching', () => {
    it('should successfully extract content from valid HTML', async () => {
      const mockHtml = `
        <!DOCTYPE html>
        <html>
          <head><title>Test Article</title></head>
          <body>
            <article>
              <h1>Main Title</h1>
              <p>This is the main content of the article.</p>
              <p>Second paragraph with more content.</p>
            </article>
          </body>
        </html>
      `

      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/html' }),
        text: async () => mockHtml,
      } as Response)

      const req = createMockRequest({ url: 'https://example.com/article' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.content).toBeTruthy()
      expect(data.url).toBe('https://example.com/article')
    })

    it('should return 500 for network errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'))

      const req = createMockRequest({ url: 'https://example.com/article' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toContain('Failed to fetch URL')
    })

    it('should return 500 for non-200 HTTP responses', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        headers: new Headers({ 'content-type': 'text/html' }),
      } as Response)

      const req = createMockRequest({ url: 'https://example.com/notfound' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toContain('HTTP 404')
    })

    it('should return 400 for non-HTML content types', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        text: async () => '{"key": "value"}',
      } as Response)

      const req = createMockRequest({ url: 'https://example.com/api/data' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('HTML content')
    })

    it('should return 422 for empty HTML', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/html' }),
        text: async () => '',
      } as Response)

      const req = createMockRequest({ url: 'https://example.com/empty' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(422)
      expect(data.error).toContain('No content')
    })

    it('should return 422 when no readable content can be extracted', async () => {
      const mockHtml = '<html><head></head><body></body></html>'

      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/html' }),
        text: async () => mockHtml,
      } as Response)

      const req = createMockRequest({ url: 'https://example.com/empty' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(422)
      expect(data.error).toContain('Could not extract')
    })
  })

  describe('Content sanitization', () => {
    it('should remove script tags from content', async () => {
      const mockHtml = `
        <!DOCTYPE html>
        <html>
          <head><title>Test</title></head>
          <body>
            <article>
              <h1>Title</h1>
              <p>Safe content</p>
              <script>alert('XSS')</script>
            </article>
          </body>
        </html>
      `

      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/html' }),
        text: async () => mockHtml,
      } as Response)

      const req = createMockRequest({ url: 'https://example.com/article' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.content).not.toContain('<script>')
      expect(data.content).not.toContain('alert')
    })

    it('should preserve images with safe attributes', async () => {
      const mockHtml = `
        <!DOCTYPE html>
        <html>
          <head><title>Test</title></head>
          <body>
            <article>
              <h1>Title</h1>
              <p>Content with image:</p>
              <img src="https://example.com/image.jpg" alt="Test image" />
            </article>
          </body>
        </html>
      `

      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/html' }),
        text: async () => mockHtml,
      } as Response)

      const req = createMockRequest({ url: 'https://example.com/article' })
      const response = await POST(req)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.content).toContain('<img')
      expect(data.content).toContain('src=')
    })
  })

  describe('Rate limiting', () => {
    it('should allow requests within rate limit', async () => {
      const mockHtml = '<html><body><article><p>Content</p></article></body></html>'

      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/html' }),
        text: async () => mockHtml,
      } as Response)

      const headers = { 'x-forwarded-for': '192.168.1.1' }

      for (let i = 0; i < 5; i++) {
        const req = createMockRequest({ url: `https://example.com/article${i}` }, headers)
        const response = await POST(req)
        expect(response.status).toBe(200)
      }
    })

    it('should block requests exceeding rate limit', async () => {
      const mockHtml = '<html><body><article><p>Content</p></article></body></html>'

      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'text/html' }),
        text: async () => mockHtml,
      } as Response)

      const headers = { 'x-forwarded-for': '192.168.1.100' }

      for (let i = 0; i < 11; i++) {
        const req = createMockRequest({ url: `https://example.com/test${i}` }, headers)
        const response = await POST(req)

        if (i < 10) {
          expect(response.status).toBe(200)
        } else {
          expect(response.status).toBe(429)
          const data = await response.json()
          expect(data.error).toContain('Rate limit')
        }
      }
    })
  })
})

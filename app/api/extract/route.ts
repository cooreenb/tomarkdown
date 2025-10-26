import { NextRequest, NextResponse } from 'next/server'
import { JSDOM } from 'jsdom'
import { Readability } from '@mozilla/readability'
import sanitizeHtml from 'sanitize-html'
import { getRateLimitKey, checkRateLimit } from '@/lib/rateLimit'

function validateUrl(urlString: string): { valid: boolean; url?: URL; error?: string } {
  try {
    const url = new URL(urlString)
    
    if (!['http:', 'https:'].includes(url.protocol)) {
      return { valid: false, error: 'Only HTTP and HTTPS protocols are supported' }
    }
    
    if (!url.hostname) {
      return { valid: false, error: 'Invalid URL: missing hostname' }
    }
    
    return { valid: true, url }
  } catch (error) {
    return { valid: false, error: 'Invalid URL format' }
  }
}

async function fetchWithTimeout(url: string, timeout = 10000): Promise<Response> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)
  
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; URLImportBot/1.0)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate',
        'Connection': 'keep-alive',
      },
    })
    return response
  } finally {
    clearTimeout(timeoutId)
  }
}

function extractContent(html: string, url: string): { content: string | null; title?: string } {
  try {
    const dom = new JSDOM(html, { url })
    const reader = new Readability(dom.window.document)
    const article = reader.parse()
    
    if (article && article.content) {
      const sanitized = sanitizeHtml(article.content, {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2']),
        allowedAttributes: {
          ...sanitizeHtml.defaults.allowedAttributes,
          img: ['src', 'alt', 'title', 'width', 'height'],
          a: ['href', 'name', 'target', 'rel'],
        },
        allowedSchemes: ['http', 'https', 'mailto'],
        allowedSchemesByTag: {
          img: ['http', 'https', 'data'],
        },
      })
      
      return { content: sanitized, title: article.title }
    }
    
    const textContent = dom.window.document.body.textContent?.trim()
    if (textContent && textContent.length > 0) {
      return { content: `<p>${textContent}</p>` }
    }
    
    return { content: null }
  } catch (error) {
    console.error('Error extracting content:', error)
    return { content: null }
  }
}

export async function POST(req: NextRequest) {
  try {
    const rateLimitKey = getRateLimitKey(req)
    
    if (!checkRateLimit(rateLimitKey)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      )
    }
    
    const body = await req.json()
    const { url } = body
    
    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      )
    }
    
    const validation = validateUrl(url)
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error || 'Invalid URL' },
        { status: 400 }
      )
    }
    
    let response: Response
    try {
      response = await fetchWithTimeout(url)
    } catch (error: any) {
      if (error.name === 'AbortError') {
        return NextResponse.json(
          { error: 'Request timeout: The URL took too long to respond' },
          { status: 500 }
        )
      }
      return NextResponse.json(
        { error: 'Failed to fetch URL: Network error or URL unreachable' },
        { status: 500 }
      )
    }
    
    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch URL: HTTP ${response.status}` },
        { status: 500 }
      )
    }
    
    const contentType = response.headers.get('content-type') || ''
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml')) {
      return NextResponse.json(
        { error: 'URL does not return HTML content' },
        { status: 400 }
      )
    }
    
    const html = await response.text()
    
    if (!html || html.trim().length === 0) {
      return NextResponse.json(
        { error: 'No content received from URL' },
        { status: 422 }
      )
    }
    
    const { content, title } = extractContent(html, url)
    
    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: 'Could not extract readable content from the page' },
        { status: 422 }
      )
    }
    
    return NextResponse.json({
      success: true,
      content,
      title,
      url,
    })
  } catch (error: any) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

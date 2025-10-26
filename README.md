# URL Import Editor

A Next.js application that allows users to import and edit content from URLs using a rich text editor powered by TipTap.

## Features

- **URL Import**: Import content from any public web page by providing a URL
- **Content Extraction**: Uses JSDOM and @mozilla/readability to extract the main article content
- **Content Sanitization**: Sanitizes HTML to remove scripts and unsafe tags while preserving formatting and images
- **Rich Text Editor**: Edit imported content using TipTap with StarterKit extensions
- **Rate Limiting**: Lightweight in-memory rate limiting (10 requests per minute per IP) using LRU cache
- **Validation**: Client-side and server-side URL validation
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Visual feedback during content import
- **Responsive Design**: Clean, modern UI that works on all devices

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Editor**: TipTap with React
- **Content Extraction**: JSDOM + @mozilla/readability
- **Sanitization**: sanitize-html
- **Rate Limiting**: lru-cache
- **Testing**: Jest + React Testing Library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Build

```bash
npm run build
npm start
```

## API

### POST `/api/extract`

Extract content from a URL.

**Request Body:**
```json
{
  "url": "https://example.com/article"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "content": "<p>Sanitized HTML content...</p>",
  "title": "Article Title",
  "url": "https://example.com/article"
}
```

**Error Responses:**
- `400`: Invalid URL or non-HTML content
- `422`: No readable content could be extracted
- `429`: Rate limit exceeded
- `500`: Fetch failure or timeout

## Features in Detail

### URL Validation

- Validates URL format on client and server
- Only allows HTTP and HTTPS protocols
- Checks for valid hostname

### Content Extraction

- Uses Mozilla's Readability algorithm to extract main content
- Handles different HTML encodings
- Falls back to text content if article extraction fails
- Configurable timeout (10 seconds default)

### Content Sanitization

- Removes scripts and unsafe HTML
- Preserves formatting (headings, paragraphs, lists)
- Keeps images with safe attributes
- Allows safe links with proper schemes

### Rate Limiting

- 10 requests per minute per IP address
- In-memory LRU cache with 15-minute TTL
- Handles both `x-forwarded-for` and `x-real-ip` headers

## Project Structure

```
.
├── app/
│   ├── api/
│   │   └── extract/
│   │       └── route.ts         # API endpoint for URL extraction
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Main page with editor
│   └── globals.css              # Global styles
├── components/
│   ├── UrlImport.tsx            # URL import component
│   └── UrlImport.module.css     # Component styles
├── lib/
│   └── rateLimit.ts             # Rate limiting utilities
├── __tests__/
│   ├── api/
│   │   └── extract.test.ts      # API route tests
│   └── components/
│       └── UrlImport.test.tsx   # Component tests
└── package.json
```

## Testing

The project includes comprehensive tests covering:

- **API Route Tests**:
  - URL validation (missing, invalid format, unsupported protocols)
  - Content fetching (success, network errors, HTTP errors)
  - Content type validation
  - Empty content handling
  - Content sanitization (script removal, image preservation)
  - Rate limiting

- **Component Tests**:
  - Rendering
  - Input validation
  - Form submission
  - Loading states
  - Error handling
  - Success states
  - Editor integration

## License

MIT

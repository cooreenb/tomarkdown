# Next.js Editor with TipTap

A modern rich text editor built with Next.js 13+ (App Router), TypeScript, Tailwind CSS, and TipTap.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS v4** - Utility-first CSS framework with dark-neutral palette
- **TipTap** - Headless rich text editor
- **Additional Libraries**:
  - `@tiptap/react` - TipTap React integration
  - `@tiptap/starter-kit` - Essential editor extensions
  - `@tiptap/extension-link` - Link support
  - `@tiptap/extension-image` - Image support
  - `@tiptap/extension-code-block-lowlight` - Code highlighting
  - `tiptap-markdown` - Markdown support
  - `highlight.js` & `lowlight` - Syntax highlighting
  - `@mozilla/readability` - Content extraction
  - `jsdom` - DOM manipulation
  - `sanitize-html` - HTML sanitization

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy the environment variables file:

```bash
cp .env.example .env.local
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The app will automatically reload as you edit files.

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
.
├── app/
│   ├── layout.tsx        # Root layout with header/footer
│   ├── page.tsx          # Home page (placeholder for editor)
│   └── globals.css       # Global styles with Tailwind
├── public/               # Static assets
├── .env.example          # Environment variables template
├── next.config.ts        # Next.js configuration
├── tsconfig.json         # TypeScript configuration
├── postcss.config.mjs    # PostCSS configuration
└── eslint.config.mjs     # ESLint configuration
```

## Features

- ✅ Next.js 13+ App Router with TypeScript
- ✅ Tailwind CSS v4 with dark mode support
- ✅ Dark-neutral color palette
- ✅ Responsive layout with header/footer
- ✅ ESLint configured
- ✅ TipTap and extensions ready to use

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [TipTap Documentation](https://tiptap.dev/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deployment

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

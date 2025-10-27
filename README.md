# toMarkdown

A Next.js 14 application scaffolded with the App Router, TypeScript, Tailwind CSS, and foundational content editing dependencies for the toMarkdown project.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or newer (Next.js 14 requirement)
- npm 9+

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

### Available Scripts

- `npm run dev` – Runs the Next.js development server.
- `npm run build` – Builds the application for production.
- `npm run start` – Starts the production server after building.
- `npm run lint` – Runs ESLint using the Next.js config.

## Tailwind CSS

Tailwind CSS is configured in `tailwind.config.ts` and globally loaded in `app/globals.css`. You can start creating components in the `app` directory and apply utility classes directly.

## Environment Variables

Copy `.env.example` to `.env.local` and adjust values as needed.

```bash
cp .env.example .env.local
```

## Project Structure

```
app/
  layout.tsx      # Root layout with global styles
  page.tsx        # Placeholder home page
  globals.css     # Tailwind layers and design tokens
public/
  ...             # Static assets served by Next.js
```

## Dependencies for Upcoming Work

The project already includes the following packages required for upcoming tasks:

- `@tiptap/react`
- `@tiptap/starter-kit`
- `tiptap-markdown`
- `@mozilla/readability`
- `jsdom`
- `sanitize-html`
- `highlight.js`

These libraries will power the markdown conversion and editor experience planned for future iterations.

## License

This project is private and intended for the toMarkdown team.

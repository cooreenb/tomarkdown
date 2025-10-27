export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
          WIP Editor Experience
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          toMarkdown helps teams turn rich content into beautiful markdown.
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          The editing experience will live here soon. For now, the project ships with a
          modern Next.js 14 &amp; Tailwind CSS foundation alongside the content tooling
          dependencies required for upcoming workstreams.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-lg bg-brand-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-brand-700"
          >
            Explore Next.js Docs
          </a>
          <a
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-brand-200 hover:text-brand-700"
          >
            Tailwind CSS Docs
          </a>
        </div>
      </section>
    </main>
  );
}

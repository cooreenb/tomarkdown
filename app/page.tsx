export default function Home() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-lg border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
        <h2 className="mb-4 text-2xl font-bold text-neutral-900 dark:text-neutral-50">
          Welcome to the Editor
        </h2>
        <p className="text-neutral-700 dark:text-neutral-300">
          This is a placeholder page ready to host the TipTap editor.
          The editor component will be added in upcoming tickets.
        </p>
        <div className="mt-6 rounded border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
          <h3 className="mb-2 font-semibold text-neutral-900 dark:text-neutral-50">
            Dependencies Installed:
          </h3>
          <ul className="list-inside list-disc space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
            <li>@tiptap/react</li>
            <li>@tiptap/starter-kit</li>
            <li>@tiptap/extension-link</li>
            <li>@tiptap/extension-image</li>
            <li>@tiptap/extension-code-block-lowlight</li>
            <li>tiptap-markdown</li>
            <li>highlight.js & lowlight</li>
            <li>@mozilla/readability</li>
            <li>jsdom</li>
            <li>sanitize-html</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

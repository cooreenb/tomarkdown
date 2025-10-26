interface MarkdownPreviewProps {
  markdown: string
}

export default function MarkdownPreview({ markdown }: MarkdownPreviewProps) {
  return (
    <div className="p-6">
      <div className="mb-4 pb-2 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-700">Markdown Preview</h2>
      </div>
      <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none">
        <pre className="bg-gray-50 p-4 rounded-lg overflow-auto text-sm">
          <code>{markdown || 'Start typing to see markdown output...'}</code>
        </pre>
      </div>
    </div>
  )
}

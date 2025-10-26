'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import UrlImport from '@/components/UrlImport'

export default function Home() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Import content from a URL to get started...</p>',
    editorProps: {
      attributes: {
        class: 'tiptap',
      },
    },
  })

  return (
    <div className="container">
      <h1>URL Import Editor</h1>
      <UrlImport editor={editor} />
      <div className="editor-wrapper">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

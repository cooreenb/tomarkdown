import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import { common, createLowlight } from 'lowlight'
import { Markdown } from 'tiptap-markdown'
import { useState } from 'react'
import Toolbar from './Toolbar'
import MarkdownPreview from './MarkdownPreview'

const lowlight = createLowlight(common)

export default function Editor() {
  const [showPreview, setShowPreview] = useState(false)

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline hover:text-blue-800',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg',
        },
      }),
      CodeBlockLowlight.configure({
        lowlight,
        HTMLAttributes: {
          class: 'bg-gray-900 text-gray-100 rounded-lg p-4 my-4 overflow-x-auto',
        },
      }),
      Markdown.configure({
        html: true,
        transformPastedText: true,
        transformCopiedText: true,
      }),
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl mx-auto focus:outline-none min-h-[400px] p-6',
      },
    },
  })

  const getMarkdown = () => {
    if (!editor) return ''
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return ((editor.storage as any).markdown?.getMarkdown() as string) || ''
  }

  const togglePreview = () => {
    setShowPreview(!showPreview)
  }

  if (!editor) {
    return <div className="flex items-center justify-center h-screen">Loading editor...</div>
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-2xl font-bold text-gray-900">Rich Text Editor</h1>
            <button
              onClick={togglePreview}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                showPreview
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {showPreview ? 'Hide Preview' : 'Show Preview'}
            </button>
          </div>
          <Toolbar editor={editor} />
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className={`h-full ${showPreview ? 'grid grid-cols-1 lg:grid-cols-2 gap-4 p-4' : 'flex justify-center'}`}>
          <div className={`bg-white rounded-lg shadow-md overflow-auto ${showPreview ? '' : 'max-w-4xl w-full mx-4 my-4'}`}>
            <EditorContent editor={editor} />
          </div>
          {showPreview && (
            <div className="bg-white rounded-lg shadow-md overflow-auto">
              <MarkdownPreview markdown={getMarkdown()} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

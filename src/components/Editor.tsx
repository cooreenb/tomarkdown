import { useEditor, EditorContent } from '@tiptap/react';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Bold from '@tiptap/extension-bold';
import Italic from '@tiptap/extension-italic';
import Strike from '@tiptap/extension-strike';
import Code from '@tiptap/extension-code';
import CodeBlock from '@tiptap/extension-code-block';
import Heading from '@tiptap/extension-heading';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import ListItem from '@tiptap/extension-list-item';
import Blockquote from '@tiptap/extension-blockquote';
import HardBreak from '@tiptap/extension-hard-break';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import { useState } from 'react';
import { convertTipTapToMarkdown, MarkdownOptions } from '../utils/markdownConverter';
import { downloadMarkdownFile } from '../utils/fileUtils';
import { copyToClipboard } from '../utils/clipboardUtils';
import { MarkdownPreview } from './MarkdownPreview';

export function Editor() {
  const [showPreview, setShowPreview] = useState(false);
  const [markdownOptions, setMarkdownOptions] = useState<MarkdownOptions>({
    trimWhitespace: true,
    normalizeWhitespace: true,
  });

  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Text,
      Bold,
      Italic,
      Strike,
      Code,
      CodeBlock,
      Heading,
      BulletList,
      OrderedList,
      ListItem,
      Blockquote,
      HardBreak,
      Image,
      Link.configure({
        openOnClick: false,
      }),
    ],
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'Welcome to Markdown Editor' }],
        },
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'This is a ' },
            { type: 'text', text: 'rich text editor', marks: [{ type: 'bold' }] },
            { type: 'text', text: ' with ' },
            { type: 'text', text: 'markdown export', marks: [{ type: 'italic' }] },
            { type: 'text', text: ' capabilities.' },
          ],
        },
        {
          type: 'heading',
          attrs: { level: 2 },
          content: [{ type: 'text', text: 'Features' }],
        },
        {
          type: 'bulletList',
          content: [
            {
              type: 'listItem',
              content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Export to Markdown' }] }],
            },
            {
              type: 'listItem',
              content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Download as .md file' }] }],
            },
            {
              type: 'listItem',
              content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Copy to clipboard' }] }],
            },
          ],
        },
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Code example: ' },
            { type: 'text', text: 'console.log("Hello")', marks: [{ type: 'code' }] },
          ],
        },
        {
          type: 'codeBlock',
          attrs: { language: 'javascript' },
          content: [{ type: 'text', text: 'function greet() {\n  return "Hello, World!";\n}' }],
        },
        {
          type: 'blockquote',
          content: [
            {
              type: 'paragraph',
              content: [{ type: 'text', text: 'This is a blockquote with important information.' }],
            },
          ],
        },
      ],
    },
  });

  const handleExportMarkdown = () => {
    if (!editor) return;
    const json = editor.getJSON();
    const markdown = convertTipTapToMarkdown(json, markdownOptions);
    console.log('Exported Markdown:', markdown);
    alert('Markdown exported to console!');
  };

  const handleDownloadMarkdown = () => {
    if (!editor) return;
    const json = editor.getJSON();
    const markdown = convertTipTapToMarkdown(json, markdownOptions);
    downloadMarkdownFile(markdown);
  };

  const handleCopyMarkdown = async () => {
    if (!editor) return;
    const json = editor.getJSON();
    const markdown = convertTipTapToMarkdown(json, markdownOptions);
    await copyToClipboard(markdown);
  };

  if (!editor) {
    return <div>Loading editor...</div>;
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ marginBottom: '20px' }}>Markdown Export Editor</h1>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('bold') ? '#333' : '#fff',
            color: editor.isActive('bold') ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Bold
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('italic') ? '#333' : '#fff',
            color: editor.isActive('italic') ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Italic
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('strike') ? '#333' : '#fff',
            color: editor.isActive('strike') ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Strike
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCode().run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('code') ? '#333' : '#fff',
            color: editor.isActive('code') ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Code
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('heading', { level: 1 }) ? '#333' : '#fff',
            color: editor.isActive('heading', { level: 1 }) ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          H1
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('heading', { level: 2 }) ? '#333' : '#fff',
            color: editor.isActive('heading', { level: 2 }) ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          H2
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('bulletList') ? '#333' : '#fff',
            color: editor.isActive('bulletList') ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Bullet List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('orderedList') ? '#333' : '#fff',
            color: editor.isActive('orderedList') ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Ordered List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('codeBlock') ? '#333' : '#fff',
            color: editor.isActive('codeBlock') ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Code Block
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          style={{
            padding: '8px 12px',
            backgroundColor: editor.isActive('blockquote') ? '#333' : '#fff',
            color: editor.isActive('blockquote') ? '#fff' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Quote
        </button>
      </div>

      <EditorContent
        editor={editor}
        style={{
          border: '1px solid #ddd',
          borderRadius: '4px',
          padding: '16px',
          minHeight: '300px',
          marginBottom: '20px',
        }}
      />

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={handleExportMarkdown}
          style={{
            padding: '10px 16px',
            backgroundColor: '#2196f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
          }}
        >
          Export Markdown
        </button>
        <button
          onClick={handleDownloadMarkdown}
          style={{
            padding: '10px 16px',
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
          }}
        >
          Download .md
        </button>
        <button
          onClick={handleCopyMarkdown}
          style={{
            padding: '10px 16px',
            backgroundColor: '#ff9800',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
          }}
        >
          Copy Markdown
        </button>
        <button
          onClick={() => setShowPreview(!showPreview)}
          style={{
            padding: '10px 16px',
            backgroundColor: '#9c27b0',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
          }}
        >
          {showPreview ? 'Hide Preview' : 'Show Preview'}
        </button>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <input
            type="checkbox"
            checked={markdownOptions.trimWhitespace}
            onChange={(e) => setMarkdownOptions({ ...markdownOptions, trimWhitespace: e.target.checked })}
          />
          Trim Whitespace
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <input
            type="checkbox"
            checked={markdownOptions.normalizeWhitespace}
            onChange={(e) => setMarkdownOptions({ ...markdownOptions, normalizeWhitespace: e.target.checked })}
          />
          Normalize Whitespace
        </label>
      </div>

      {showPreview && (
        <div>
          <h2 style={{ marginBottom: '10px' }}>Markdown Preview</h2>
          <MarkdownPreview json={editor.getJSON()} options={markdownOptions} />
        </div>
      )}
    </div>
  );
}

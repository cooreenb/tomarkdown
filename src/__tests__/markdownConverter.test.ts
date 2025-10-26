import { describe, it, expect } from 'vitest';
import { convertTipTapToMarkdown } from '../utils/markdownConverter';

describe('markdownConverter', () => {
  describe('basic text', () => {
    it('converts plain text', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'Hello, world!' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('Hello, world!');
    });

    it('escapes special markdown characters', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: '*asterisk* _underscore_ [bracket]' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('\\*asterisk\\*');
      expect(markdown).toContain('\\_underscore\\_');
      expect(markdown).toContain('\\[bracket\\]');
    });
  });

  describe('headings', () => {
    it('converts heading level 1', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'heading',
            attrs: { level: 1 },
            content: [{ type: 'text', text: 'Main Title' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('# Main Title');
    });

    it('converts heading level 2', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'heading',
            attrs: { level: 2 },
            content: [{ type: 'text', text: 'Subtitle' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('## Subtitle');
    });

    it('converts heading level 3', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'heading',
            attrs: { level: 3 },
            content: [{ type: 'text', text: 'Section' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('### Section');
    });
  });

  describe('text emphasis', () => {
    it('converts bold text', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'This is ', marks: [] },
              { type: 'text', text: 'bold', marks: [{ type: 'bold' }] },
              { type: 'text', text: ' text', marks: [] },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('**bold**');
    });

    it('converts italic text', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'This is ', marks: [] },
              { type: 'text', text: 'italic', marks: [{ type: 'italic' }] },
              { type: 'text', text: ' text', marks: [] },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('*italic*');
    });

    it('converts strikethrough text', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'This is ', marks: [] },
              { type: 'text', text: 'strikethrough', marks: [{ type: 'strike' }] },
              { type: 'text', text: ' text', marks: [] },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('~~strikethrough~~');
    });

    it('converts inline code', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'Use ', marks: [] },
              { type: 'text', text: 'console.log()', marks: [{ type: 'code' }] },
              { type: 'text', text: ' to debug', marks: [] },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('`console.log()`');
    });

    it('converts combined bold and italic', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'bold and italic', marks: [{ type: 'bold' }, { type: 'italic' }] },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('**');
      expect(markdown).toContain('*');
    });
  });

  describe('links', () => {
    it('converts simple link', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Visit Google',
                marks: [{ type: 'link', attrs: { href: 'https://google.com' } }],
              },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('[Visit Google](https://google.com)');
    });
  });

  describe('lists', () => {
    it('converts bullet list', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'bulletList',
            content: [
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'First item' }] }],
              },
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Second item' }] }],
              },
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Third item' }] }],
              },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('- First item');
      expect(markdown).toContain('- Second item');
      expect(markdown).toContain('- Third item');
    });

    it('converts ordered list', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'orderedList',
            content: [
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'First step' }] }],
              },
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Second step' }] }],
              },
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Third step' }] }],
              },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('1. First step');
      expect(markdown).toContain('2. Second step');
      expect(markdown).toContain('3. Third step');
    });
  });

  describe('code blocks', () => {
    it('converts code block without language', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'codeBlock',
            content: [{ type: 'text', text: 'const x = 42;' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('```');
      expect(markdown).toContain('const x = 42;');
    });

    it('converts code block with language', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'codeBlock',
            attrs: { language: 'javascript' },
            content: [{ type: 'text', text: 'function test() {\n  return true;\n}' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('```javascript');
      expect(markdown).toContain('function test()');
    });
  });

  describe('blockquotes', () => {
    it('converts blockquote', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'blockquote',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'This is a quote' }],
              },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('> This is a quote');
    });

    it('converts multi-paragraph blockquote', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'blockquote',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'First paragraph' }],
              },
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Second paragraph' }],
              },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('> First paragraph');
      expect(markdown).toContain('> Second paragraph');
    });
  });

  describe('images', () => {
    it('converts image without alt text', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'image',
                attrs: { src: 'https://example.com/image.png' },
              },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('![](https://example.com/image.png)');
    });

    it('converts image with alt text', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'image',
                attrs: { src: 'https://example.com/image.png', alt: 'Test Image' },
              },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('![Test Image](https://example.com/image.png)');
    });

    it('converts image with title', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'image',
                attrs: { src: 'https://example.com/image.png', alt: 'Test', title: 'Image Title' },
              },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('![Test](https://example.com/image.png "Image Title")');
    });
  });

  describe('hard breaks', () => {
    it('converts hard break to markdown line break', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'First line' },
              { type: 'hardBreak' },
              { type: 'text', text: 'Second line' },
            ],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('First line  \nSecond line');
    });
  });

  describe('options', () => {
    it('trims whitespace when option is enabled', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'Test' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json, { trimWhitespace: true });
      expect(markdown).toBe('Test');
      expect(markdown[0]).not.toBe(' ');
      expect(markdown[markdown.length - 1]).not.toBe(' ');
    });

    it('normalizes multiple consecutive line breaks', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'First' }],
          },
          {
            type: 'paragraph',
            content: [],
          },
          {
            type: 'paragraph',
            content: [],
          },
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'Second' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json, { normalizeWhitespace: true });
      expect(markdown).not.toContain('\n\n\n\n');
    });
  });

  describe('complex documents', () => {
    it('converts a complex document with multiple node types', () => {
      const json = {
        type: 'doc',
        content: [
          {
            type: 'heading',
            attrs: { level: 1 },
            content: [{ type: 'text', text: 'My Document' }],
          },
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'This is ' },
              { type: 'text', text: 'bold', marks: [{ type: 'bold' }] },
              { type: 'text', text: ' and ' },
              { type: 'text', text: 'italic', marks: [{ type: 'italic' }] },
              { type: 'text', text: ' text.' },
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
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Feature one' }] }],
              },
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Feature two' }] }],
              },
            ],
          },
          {
            type: 'codeBlock',
            attrs: { language: 'javascript' },
            content: [{ type: 'text', text: 'console.log("Hello");' }],
          },
        ],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toContain('# My Document');
      expect(markdown).toContain('**bold**');
      expect(markdown).toContain('*italic*');
      expect(markdown).toContain('## Features');
      expect(markdown).toContain('- Feature one');
      expect(markdown).toContain('```javascript');
    });
  });

  describe('error handling', () => {
    it('handles empty document', () => {
      const json = {
        type: 'doc',
        content: [],
      };
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toBe('');
    });

    it('handles malformed JSON gracefully', () => {
      const json = null;
      const markdown = convertTipTapToMarkdown(json);
      expect(markdown).toBe('');
    });
  });
});

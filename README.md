# Markdown Export Editor

A rich text editor with comprehensive Markdown export capabilities built with TipTap and React.

## Features

- **Rich Text Editing**: Full-featured editor with support for:
  - Headings (H1-H6)
  - Text formatting (bold, italic, strikethrough)
  - Inline code
  - Code blocks with syntax highlighting
  - Bullet and ordered lists
  - Blockquotes
  - Links
  - Images
  - Hard breaks

- **Markdown Export**: Convert editor content to clean Markdown with:
  - Export Markdown (logs to console)
  - Download as .md file
  - Copy to clipboard
  - Live preview

- **Customization Options**:
  - Trim whitespace
  - Normalize whitespace (remove excessive line breaks)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Testing

```bash
npm test
```

## Type Checking

```bash
npm run typecheck
```

## Linting

```bash
npm run lint
```

## Architecture

### Components

- **Editor**: Main editor component with controls and actions
- **MarkdownPreview**: Live preview of converted Markdown
- **Toast**: Toast notification system for user feedback

### Utils

- **markdownConverter**: Core conversion logic from TipTap JSON to Markdown
  - Preserves all formatting
  - Properly escapes special characters
  - Supports optional whitespace trimming/normalization

- **fileUtils**: File download utilities using Blob API
- **clipboardUtils**: Clipboard operations with fallback support
- **toastUtils**: Toast notification system

## Testing

Comprehensive test coverage for:

- Markdown conversion for all node types
- Special character escaping
- File download functionality
- Clipboard copy with navigator.clipboard mocking
- Error handling

## Acceptance Criteria

✅ Exported markdown matches editor formatting  
✅ Download produces a valid .md file  
✅ Copy places markdown on clipboard  
✅ Preview stays in sync with editor  
✅ Tests verify conversions and utilities

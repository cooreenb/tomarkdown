# Rich Text Editor with TipTap

A modern, feature-rich text editor built with React, TypeScript, TipTap, and Tailwind CSS. This editor provides a clean, intuitive interface for creating and editing formatted content with live Markdown preview.

## Features

### Editor Capabilities
- **Rich Text Formatting**: Bold, italic, inline code
- **Headings**: H1, H2, H3 support
- **Lists**: Ordered and unordered lists
- **Block Elements**: Blockquotes, code blocks with syntax highlighting, horizontal rules
- **Links**: Add and remove hyperlinks with custom URLs
- **Images**: Insert images via URL
- **Code Blocks**: Syntax highlighting for JavaScript, TypeScript, HTML, CSS, Python, and more
- **Undo/Redo**: Full history support

### UI Features
- **Modern Toolbar**: Intuitive button-based toolbar with active/disabled states
- **Keyboard Shortcuts**: Quick access to formatting commands
- **Split-View Preview**: Toggle real-time Markdown preview
- **Responsive Design**: Adapts to desktop and mobile screens
- **Clean Layout**: Professional appearance with consistent spacing
- **Accessible**: High contrast colors and semantic HTML

### Technical Features
- **TypeScript**: Full type safety
- **TipTap Editor**: Built on ProseMirror with StarterKit extensions
- **Markdown Support**: Real-time conversion to Markdown format
- **Syntax Highlighting**: Lowlight integration for code blocks
- **Comprehensive Tests**: React Testing Library smoke tests
- **Tailwind CSS**: Modern styling with Tailwind v4
- **Vite**: Fast development and optimized builds

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Testing

Run tests:

```bash
npm run test
```

Run tests with UI:

```bash
npm run test:ui
```

### Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Editor.tsx           # Main editor component
│   ├── Toolbar.tsx          # Formatting toolbar
│   ├── MarkdownPreview.tsx  # Live markdown preview
│   └── Editor.test.tsx      # Editor tests
├── test/
│   └── setup.ts            # Test configuration
├── index.css               # Global styles
├── main.tsx                # Application entry point
└── App.tsx                 # Root component
```

## Usage

### Basic Editing
- Click formatting buttons in the toolbar to apply styles
- Use keyboard shortcuts for quick formatting (Ctrl+B for bold, Ctrl+I for italic, etc.)
- Type naturally - the editor handles formatting preservation

### Adding Links
1. Click the link button (🔗)
2. Enter the URL
3. Click "Add" or press Enter
4. To remove a link, click the remove link button (🔗✕)

### Adding Images
1. Click the image button (🖼️)
2. Enter the image URL
3. Click "Add" or press Enter

### Markdown Preview
1. Click "Show Preview" to toggle the markdown preview panel
2. The preview updates in real-time as you type
3. On desktop, both editor and preview are visible side-by-side
4. On mobile, they stack vertically

### Code Blocks
1. Click the code block button ({ })
2. Start typing code
3. Syntax highlighting is automatically applied

## Keyboard Shortcuts

- **Ctrl+B**: Bold
- **Ctrl+I**: Italic  
- **Ctrl+E**: Inline code
- **Ctrl+Z**: Undo
- **Ctrl+Shift+Z**: Redo

## Technologies

- **React 19**: UI framework
- **TypeScript**: Type-safe JavaScript
- **TipTap**: Rich text editor framework
- **Tailwind CSS v4**: Utility-first CSS framework
- **Lowlight**: Syntax highlighting
- **Vitest**: Testing framework
- **React Testing Library**: Component testing
- **Vite**: Build tool

## Browser Support

Modern browsers including:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

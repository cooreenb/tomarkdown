export interface MarkdownOptions {
  trimWhitespace?: boolean;
  normalizeWhitespace?: boolean;
}

interface TipTapNode {
  type: string;
  content?: TipTapNode[];
  text?: string;
  marks?: Array<{ type: string; attrs?: Record<string, unknown> }>;
  attrs?: Record<string, unknown>;
}

function escapeMarkdown(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\*/g, '\\*')
    .replace(/_/g, '\\_')
    .replace(/\[/g, '\\[')
    .replace(/\]/g, '\\]')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/</g, '\\<')
    .replace(/>/g, '\\>')
    .replace(/`/g, '\\`')
    .replace(/~/g, '\\~')
    .replace(/#/g, '\\#');
}

function processTextWithMarks(node: TipTapNode): string {
  if (!node.text) return '';
  
  let text = node.text;
  const marks = node.marks || [];
  
  let needsEscape = true;
  
  for (const mark of marks) {
    if (mark.type === 'code') {
      text = `\`${text}\``;
      needsEscape = false;
    }
  }
  
  if (needsEscape) {
    text = escapeMarkdown(text);
  }
  
  for (const mark of marks) {
    if (mark.type === 'bold') {
      text = `**${text}**`;
    } else if (mark.type === 'italic') {
      text = `*${text}*`;
    } else if (mark.type === 'strike') {
      text = `~~${text}~~`;
    } else if (mark.type === 'link' && mark.attrs?.href) {
      text = `[${text}](${mark.attrs.href})`;
    }
  }
  
  return text;
}

function convertNode(node: TipTapNode, indent = '', listType?: 'ordered' | 'bullet', listIndex?: number): string {
  if (node.type === 'text') {
    return processTextWithMarks(node);
  }
  
  if (node.type === 'hardBreak') {
    return '  \n';
  }
  
  const content = node.content || [];
  
  switch (node.type) {
    case 'doc':
      return content.map(child => convertNode(child, indent)).join('\n\n');
    
    case 'paragraph':
      if (content.length === 0) return '';
      return content.map(child => convertNode(child, indent)).join('');
    
    case 'heading': {
      const level = (node.attrs?.level as number) || 1;
      const headingText = content.map(child => convertNode(child, indent)).join('');
      return '#'.repeat(level) + ' ' + headingText;
    }
    
    case 'bulletList': {
      return content.map(child => convertNode(child, indent, 'bullet')).join('\n');
    }
    
    case 'orderedList': {
      return content.map((child, index) => convertNode(child, indent, 'ordered', index + 1)).join('\n');
    }
    
    case 'listItem': {
      const listContent = content.map(child => {
        if (child.type === 'paragraph') {
          return (child.content || []).map(c => convertNode(c, indent + '  ')).join('');
        }
        return convertNode(child, indent + '  ');
      }).join('\n');
      
      if (listType === 'ordered') {
        return `${indent}${listIndex}. ${listContent}`;
      } else {
        return `${indent}- ${listContent}`;
      }
    }
    
    case 'codeBlock': {
      const language = (node.attrs?.language as string) || '';
      const code = content.map(child => child.text || '').join('');
      return '```' + language + '\n' + code + '\n```';
    }
    
    case 'blockquote': {
      const blockquoteContent = content.map(child => {
        const text = convertNode(child, indent);
        return text.split('\n').map(line => '> ' + line).join('\n');
      }).join('\n>\n');
      return blockquoteContent;
    }
    
    case 'image': {
      const src = (node.attrs?.src as string) || '';
      const alt = (node.attrs?.alt as string) || '';
      const title = (node.attrs?.title as string) || '';
      if (title) {
        return `![${alt}](${src} "${title}")`;
      }
      return `![${alt}](${src})`;
    }
    
    default:
      return content.map(child => convertNode(child, indent)).join('');
  }
}

export function convertTipTapToMarkdown(json: unknown, options: MarkdownOptions = {}): string {
  const { trimWhitespace = false, normalizeWhitespace = false } = options;
  
  try {
    const doc = json as TipTapNode;
    let markdown = convertNode(doc);
    
    if (normalizeWhitespace) {
      markdown = markdown.replace(/\n{3,}/g, '\n\n');
    }
    
    if (trimWhitespace) {
      markdown = markdown.trim();
    }
    
    return markdown;
  } catch (error) {
    console.error('Error converting TipTap JSON to Markdown:', error);
    return '';
  }
}

import { useMemo } from 'react';
import { convertTipTapToMarkdown, MarkdownOptions } from '../utils/markdownConverter';

interface MarkdownPreviewProps {
  json: unknown;
  options?: MarkdownOptions;
}

export function MarkdownPreview({ json, options }: MarkdownPreviewProps) {
  const markdown = useMemo(() => {
    return convertTipTapToMarkdown(json, options);
  }, [json, options]);

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '4px',
      padding: '16px',
      backgroundColor: '#f5f5f5',
      fontFamily: 'monospace',
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-word',
      maxHeight: '400px',
      overflowY: 'auto',
    }}>
      {markdown || <span style={{ color: '#999' }}>No content</span>}
    </div>
  );
}

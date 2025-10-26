import { showSuccess, showError } from './toastUtils';

export function downloadMarkdownFile(content: string, filename = 'document.md'): void {
  try {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    
    showSuccess('Markdown file downloaded successfully!');
  } catch (error) {
    console.error('Error downloading file:', error);
    showError('Failed to download markdown file');
  }
}

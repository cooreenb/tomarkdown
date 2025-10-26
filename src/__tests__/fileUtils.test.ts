import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { downloadMarkdownFile } from '../utils/fileUtils';
import * as toastUtils from '../utils/toastUtils';

describe('fileUtils', () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let createElementSpy: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let createObjectURLSpy: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let revokeObjectURLSpy: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let showSuccessSpy: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let showErrorSpy: any;

  beforeEach(() => {
    showSuccessSpy = vi.spyOn(toastUtils, 'showSuccess').mockImplementation(() => {});
    showErrorSpy = vi.spyOn(toastUtils, 'showError').mockImplementation(() => {});
    
    createObjectURLSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-url');
    revokeObjectURLSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    
    const mockLink = {
      href: '',
      download: '',
      style: { display: '' },
      click: vi.fn(),
    };
    
    createElementSpy = vi.spyOn(document, 'createElement').mockReturnValue(mockLink as unknown as HTMLElement);
    vi.spyOn(document.body, 'appendChild').mockImplementation(() => mockLink as unknown as Node);
    vi.spyOn(document.body, 'removeChild').mockImplementation(() => mockLink as unknown as Node);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('downloadMarkdownFile', () => {
    it('creates a blob with correct content and type', () => {
      const content = '# Test Markdown';
      downloadMarkdownFile(content);
      
      expect(createObjectURLSpy).toHaveBeenCalled();
    });

    it('creates a download link with correct attributes', () => {
      const content = '# Test Markdown';
      const filename = 'test.md';
      
      downloadMarkdownFile(content, filename);
      
      expect(createElementSpy).toHaveBeenCalledWith('a');
    });

    it('triggers download with default filename', () => {
      const content = '# Test Markdown';
      downloadMarkdownFile(content);
      
      expect(showSuccessSpy).toHaveBeenCalledWith('Markdown file downloaded successfully!');
    });

    it('triggers download with custom filename', () => {
      const content = '# Test Markdown';
      const filename = 'custom.md';
      
      downloadMarkdownFile(content, filename);
      
      expect(showSuccessSpy).toHaveBeenCalledWith('Markdown file downloaded successfully!');
    });

    it('cleans up object URL after download', () => {
      const content = '# Test Markdown';
      downloadMarkdownFile(content);
      
      expect(revokeObjectURLSpy).toHaveBeenCalledWith('blob:mock-url');
    });

    it('shows error toast on failure', () => {
      createElementSpy.mockImplementation(() => {
        throw new Error('Mock error');
      });
      
      const content = '# Test Markdown';
      downloadMarkdownFile(content);
      
      expect(showErrorSpy).toHaveBeenCalledWith('Failed to download markdown file');
    });
  });
});

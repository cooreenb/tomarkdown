import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { copyToClipboard } from '../utils/clipboardUtils';
import * as toastUtils from '../utils/toastUtils';

describe('clipboardUtils', () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let showSuccessSpy: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let showErrorSpy: any;
  let originalClipboard: Clipboard | undefined;

  beforeEach(() => {
    showSuccessSpy = vi.spyOn(toastUtils, 'showSuccess').mockImplementation(() => {});
    showErrorSpy = vi.spyOn(toastUtils, 'showError').mockImplementation(() => {});
    originalClipboard = navigator.clipboard;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(navigator, 'clipboard', {
      value: originalClipboard,
      writable: true,
      configurable: true,
    });
  });

  describe('copyToClipboard', () => {
    it('uses navigator.clipboard.writeText when available', async () => {
      const writeTextMock = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: writeTextMock,
        },
        writable: true,
        configurable: true,
      });

      const text = '# Test Markdown';
      const result = await copyToClipboard(text);

      expect(writeTextMock).toHaveBeenCalledWith(text);
      expect(result).toBe(true);
      expect(showSuccessSpy).toHaveBeenCalledWith('Markdown copied to clipboard!');
    });

    it('falls back to execCommand when clipboard API is not available', async () => {
      Object.defineProperty(navigator, 'clipboard', {
        value: undefined,
        writable: true,
        configurable: true,
      });

      document.execCommand = vi.fn().mockReturnValue(true);
      const createElementSpy = vi.spyOn(document, 'createElement');
      
      const mockTextArea = {
        value: '',
        style: { position: '', left: '', top: '' },
        focus: vi.fn(),
        select: vi.fn(),
      };
      
      createElementSpy.mockReturnValue(mockTextArea as unknown as HTMLElement);
      vi.spyOn(document.body, 'appendChild').mockImplementation(() => mockTextArea as unknown as Node);
      vi.spyOn(document.body, 'removeChild').mockImplementation(() => mockTextArea as unknown as Node);

      const text = '# Test Markdown';
      const result = await copyToClipboard(text);

      expect(document.execCommand).toHaveBeenCalledWith('copy');
      expect(result).toBe(true);
      expect(showSuccessSpy).toHaveBeenCalledWith('Markdown copied to clipboard!');
    });

    it('shows error toast when clipboard API fails', async () => {
      const writeTextMock = vi.fn().mockRejectedValue(new Error('Permission denied'));
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: writeTextMock,
        },
        writable: true,
        configurable: true,
      });

      const text = '# Test Markdown';
      const result = await copyToClipboard(text);

      expect(result).toBe(false);
      expect(showErrorSpy).toHaveBeenCalledWith('Failed to copy markdown to clipboard');
    });

    it('shows error toast when execCommand fails', async () => {
      Object.defineProperty(navigator, 'clipboard', {
        value: undefined,
        writable: true,
        configurable: true,
      });

      document.execCommand = vi.fn().mockReturnValue(false);
      const createElementSpy = vi.spyOn(document, 'createElement');
      
      const mockTextArea = {
        value: '',
        style: { position: '', left: '', top: '' },
        focus: vi.fn(),
        select: vi.fn(),
      };
      
      createElementSpy.mockReturnValue(mockTextArea as unknown as HTMLElement);
      vi.spyOn(document.body, 'appendChild').mockImplementation(() => mockTextArea as unknown as Node);
      vi.spyOn(document.body, 'removeChild').mockImplementation(() => mockTextArea as unknown as Node);

      const text = '# Test Markdown';
      const result = await copyToClipboard(text);

      expect(result).toBe(false);
      expect(showErrorSpy).toHaveBeenCalledWith('Failed to copy markdown to clipboard');
    });

    it('handles empty text', async () => {
      const writeTextMock = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: writeTextMock,
        },
        writable: true,
        configurable: true,
      });

      const text = '';
      const result = await copyToClipboard(text);

      expect(writeTextMock).toHaveBeenCalledWith('');
      expect(result).toBe(true);
      expect(showSuccessSpy).toHaveBeenCalledWith('Markdown copied to clipboard!');
    });

    it('handles special characters in text', async () => {
      const writeTextMock = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: writeTextMock,
        },
        writable: true,
        configurable: true,
      });

      const text = '# Test\n\n**Bold** and *italic*\n\n```js\ncode\n```';
      const result = await copyToClipboard(text);

      expect(writeTextMock).toHaveBeenCalledWith(text);
      expect(result).toBe(true);
      expect(showSuccessSpy).toHaveBeenCalledWith('Markdown copied to clipboard!');
    });
  });
});

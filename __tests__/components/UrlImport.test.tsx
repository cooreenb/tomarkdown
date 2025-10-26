import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import UrlImport from '@/components/UrlImport'

const mockSetContent = jest.fn()
const mockEditor = {
  commands: {
    setContent: mockSetContent,
  },
} as any

global.fetch = jest.fn()
const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>

describe('UrlImport Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render input and button', () => {
    render(<UrlImport editor={mockEditor} />)
    
    expect(screen.getByPlaceholderText(/Enter URL to import/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Import content/i })).toBeInTheDocument()
  })

  it('should show validation error for empty URL on submit', async () => {
    render(<UrlImport editor={mockEditor} />)
    
    const button = screen.getByRole('button', { name: /Import content/i })
    expect(button).toBeDisabled()
  })

  it('should show validation error for invalid URL', async () => {
    render(<UrlImport editor={mockEditor} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: 'not-a-url' } })
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByText(/Please enter a valid URL/i)).toBeInTheDocument()
    })
  })

  it('should show validation error for non-HTTP(S) protocol', async () => {
    render(<UrlImport editor={mockEditor} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: 'ftp://example.com' } })
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByText(/Only HTTP and HTTPS URLs are supported/i)).toBeInTheDocument()
    })
  })

  it('should successfully import content and update editor', async () => {
    const mockContent = '<p>Test content from article</p>'
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        content: mockContent,
        title: 'Test Article',
      }),
    } as Response)

    render(<UrlImport editor={mockEditor} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const form = input.closest('form')!
    
    fireEvent.change(input, { target: { value: 'https://example.com/article' } })
    fireEvent.submit(form)
    
    await waitFor(() => {
      expect(screen.getByText(/Importing.../i)).toBeInTheDocument()
    })
    
    await waitFor(() => {
      expect(mockSetContent).toHaveBeenCalledWith(mockContent)
      expect(screen.getByText(/Successfully imported content from "Test Article"/i)).toBeInTheDocument()
    })
    
    expect(input).toHaveValue('')
  })

  it('should show error message when API returns error', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({
        error: 'Invalid URL format',
      }),
    } as Response)

    render(<UrlImport editor={mockEditor} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const form = input.closest('form')!
    
    fireEvent.change(input, { target: { value: 'https://example.com' } })
    fireEvent.submit(form)
    
    await waitFor(() => {
      expect(screen.getByText(/Invalid URL format/i)).toBeInTheDocument()
    })
    
    expect(mockSetContent).not.toHaveBeenCalled()
  })

  it('should handle network errors', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'))

    render(<UrlImport editor={mockEditor} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const form = input.closest('form')!
    
    fireEvent.change(input, { target: { value: 'https://example.com' } })
    fireEvent.submit(form)
    
    await waitFor(() => {
      expect(screen.getByText(/Network error/i)).toBeInTheDocument()
    })
    
    expect(mockSetContent).not.toHaveBeenCalled()
  })

  it('should show error when editor is not initialized', async () => {
    render(<UrlImport editor={null} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const form = input.closest('form')!
    
    fireEvent.change(input, { target: { value: 'https://example.com' } })
    fireEvent.submit(form)
    
    await waitFor(() => {
      expect(screen.getByText(/Editor not initialized/i)).toBeInTheDocument()
    })
  })

  it('should disable input and button while loading', async () => {
    mockFetch.mockImplementation(() => 
      new Promise(resolve => setTimeout(() => resolve({
        ok: true,
        json: async () => ({ success: true, content: '<p>Test</p>' }),
      } as Response), 100))
    )

    render(<UrlImport editor={mockEditor} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const button = screen.getByRole('button')
    const form = input.closest('form')!
    
    fireEvent.change(input, { target: { value: 'https://example.com' } })
    fireEvent.submit(form)
    
    await waitFor(() => {
      expect(input).toBeDisabled()
      expect(button).toBeDisabled()
    })
  })

  it('should clear validation error when user types', () => {
    render(<UrlImport editor={mockEditor} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: 'invalid' } })
    fireEvent.click(button)
    
    expect(screen.getByText(/Please enter a valid URL/i)).toBeInTheDocument()
    
    fireEvent.change(input, { target: { value: 'https://example.com' } })
    
    expect(screen.queryByText(/Please enter a valid URL/i)).not.toBeInTheDocument()
  })

  it('should call API with correct payload', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, content: '<p>Test</p>' }),
    } as Response)

    render(<UrlImport editor={mockEditor} />)
    
    const input = screen.getByPlaceholderText(/Enter URL to import/i)
    const form = input.closest('form')!
    
    const testUrl = 'https://example.com/article'
    fireEvent.change(input, { target: { value: testUrl } })
    fireEvent.submit(form)
    
    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        '/api/extract',
        expect.objectContaining({
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ url: testUrl }),
        })
      )
    })
  })
})

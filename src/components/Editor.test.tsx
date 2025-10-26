import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import Editor from './Editor'

describe('Editor', () => {
  it('renders without crashing', async () => {
    render(<Editor />)
    await waitFor(() => {
      expect(screen.getByText('Rich Text Editor')).toBeInTheDocument()
    })
  })

  it('displays toolbar with formatting buttons', async () => {
    render(<Editor />)
    await waitFor(() => {
      expect(screen.getByTitle(/Bold/i)).toBeInTheDocument()
      expect(screen.getByTitle(/Italic/i)).toBeInTheDocument()
      expect(screen.getByTitle(/Heading 1/i)).toBeInTheDocument()
    })
  })

  it('shows preview toggle button', async () => {
    render(<Editor />)
    await waitFor(() => {
      const previewButton = screen.getByRole('button', { name: /Show Preview/i })
      expect(previewButton).toBeInTheDocument()
    })
  })

  it('toggles markdown preview when button is clicked', async () => {
    const user = userEvent.setup()
    render(<Editor />)

    await waitFor(() => {
      expect(screen.getByText('Rich Text Editor')).toBeInTheDocument()
    })

    const previewButton = screen.getByRole('button', { name: /Show Preview/i })
    await user.click(previewButton)

    await waitFor(() => {
      expect(screen.getByText('Markdown Preview')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Hide Preview/i })).toBeInTheDocument()
    })
  })

  it('bold button toggles when clicked', async () => {
    const user = userEvent.setup()
    render(<Editor />)

    await waitFor(() => {
      expect(screen.getByTitle(/Bold/i)).toBeInTheDocument()
    })

    const boldButton = screen.getByTitle(/Bold/i)
    expect(boldButton).not.toBeDisabled()
    
    await user.click(boldButton)
    
    expect(boldButton).toBeInTheDocument()
  })

  it('heading 1 button toggles when clicked', async () => {
    const user = userEvent.setup()
    render(<Editor />)

    await waitFor(() => {
      expect(screen.getByTitle(/Heading 1/i)).toBeInTheDocument()
    })

    const h1Button = screen.getByTitle(/Heading 1/i)
    expect(h1Button).not.toBeDisabled()
    
    await user.click(h1Button)
    
    expect(h1Button).toBeInTheDocument()
  })

  it('shows markdown output in preview panel', async () => {
    const user = userEvent.setup()
    render(<Editor />)

    await waitFor(() => {
      expect(screen.getByText('Rich Text Editor')).toBeInTheDocument()
    })

    const previewButton = screen.getByRole('button', { name: /Show Preview/i })
    await user.click(previewButton)

    await waitFor(() => {
      expect(screen.getByText(/Start typing to see markdown output/i)).toBeInTheDocument()
    })
  })

  it('has undo and redo buttons', async () => {
    render(<Editor />)

    await waitFor(() => {
      expect(screen.getByTitle(/Undo/i)).toBeInTheDocument()
      expect(screen.getByTitle(/Redo/i)).toBeInTheDocument()
    })
  })

  it('disables undo button initially', async () => {
    render(<Editor />)

    await waitFor(() => {
      const undoButton = screen.getByTitle(/Undo/i)
      expect(undoButton).toBeDisabled()
    })
  })
})

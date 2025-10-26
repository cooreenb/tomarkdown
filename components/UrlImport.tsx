import { useState } from 'react'
import type { Editor } from '@tiptap/react'
import styles from './UrlImport.module.css'

interface UrlImportProps {
  editor: Editor | null
}

export default function UrlImport({ editor }: UrlImportProps) {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [validationError, setValidationError] = useState<string | null>(null)

  const validateUrlInput = (urlString: string): boolean => {
    if (!urlString.trim()) {
      setValidationError('URL is required')
      return false
    }

    try {
      const urlObj = new URL(urlString)
      if (!['http:', 'https:'].includes(urlObj.protocol)) {
        setValidationError('Only HTTP and HTTPS URLs are supported')
        return false
      }
      setValidationError(null)
      return true
    } catch {
      setValidationError('Please enter a valid URL')
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!editor) {
      setError('Editor not initialized')
      return
    }

    if (!validateUrlInput(url)) {
      return
    }

    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP error ${response.status}`)
      }

      if (data.success && data.content) {
        editor.commands.setContent(data.content)
        setSuccess(`Successfully imported content${data.title ? ` from "${data.title}"` : ''}`)
        setUrl('')
      } else {
        throw new Error('No content received from the server')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to import content from URL')
    } finally {
      setLoading(false)
    }
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value)
    setValidationError(null)
    setError(null)
    setSuccess(null)
  }

  return (
    <div className={styles.urlImport}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            value={url}
            onChange={handleUrlChange}
            placeholder="Enter URL to import (e.g., https://example.com/article)"
            className={`${styles.input} ${validationError ? styles.inputError : ''}`}
            disabled={loading}
            aria-label="URL to import"
            aria-invalid={!!validationError}
          />
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className={styles.button}
            aria-label={loading ? 'Importing...' : 'Import content'}
          >
            {loading ? (
              <>
                <span className={styles.spinner} aria-hidden="true"></span>
                Importing...
              </>
            ) : (
              'Import'
            )}
          </button>
        </div>
        
        {validationError && (
          <div className={styles.message} role="alert" aria-live="polite">
            <span className={styles.errorIcon}>⚠️</span>
            {validationError}
          </div>
        )}
        
        {error && (
          <div className={styles.message} role="alert" aria-live="polite">
            <span className={styles.errorIcon}>❌</span>
            {error}
          </div>
        )}
        
        {success && (
          <div className={`${styles.message} ${styles.success}`} role="status" aria-live="polite">
            <span className={styles.successIcon}>✅</span>
            {success}
          </div>
        )}
      </form>
    </div>
  )
}

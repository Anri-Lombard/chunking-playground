import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { FileUpload } from './FileUpload'

describe('FileUpload', () => {
  it('renders upload prompt', () => {
    render(<FileUpload onFileSelect={vi.fn()} isLoading={false} error={null} />)
    expect(screen.getByText(/drop a file here/i)).toBeInTheDocument()
  })

  it('shows loading state', () => {
    render(<FileUpload onFileSelect={vi.fn()} isLoading={true} error={null} />)
    expect(screen.getByText(/processing/i)).toBeInTheDocument()
  })

  it('displays error message', () => {
    render(<FileUpload onFileSelect={vi.fn()} isLoading={false} error="Failed to load" />)
    expect(screen.getByText('Failed to load')).toBeInTheDocument()
  })

  it('calls onFileSelect when file is dropped', () => {
    const onFileSelect = vi.fn()
    render(<FileUpload onFileSelect={onFileSelect} isLoading={false} error={null} />)

    const dropZone = screen.getByText(/drop a file here/i).closest('div')!
    const file = new File(['test content'], 'test.txt', { type: 'text/plain' })

    fireEvent.drop(dropZone, {
      dataTransfer: { files: [file] },
    })

    expect(onFileSelect).toHaveBeenCalledWith(file)
  })

  it('handles unicode filenames', () => {
    const onFileSelect = vi.fn()
    render(<FileUpload onFileSelect={onFileSelect} isLoading={false} error={null} />)

    const dropZone = screen.getByText(/drop a file here/i).closest('div')!
    const file = new File(['emoji 🎉 content'], '文档.txt', { type: 'text/plain' })

    fireEvent.drop(dropZone, {
      dataTransfer: { files: [file] },
    })

    expect(onFileSelect).toHaveBeenCalledWith(file)
  })
})

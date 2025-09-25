import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { SearchBar } from '../SearchBar'

describe('SearchBar', () => {
  it('renders with correct placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} />)

    const input = screen.getByPlaceholderText('Search properties...')
    expect(input).toBeInTheDocument()
  })

  it('displays the current value', () => {
    const testValue = 'test search'
    render(<SearchBar value={testValue} onChange={() => {}} />)

    const input = screen.getByDisplayValue(testValue)
    expect(input).toBeInTheDocument()
  })

  it('calls onChange when user types', async () => {
    const user = userEvent.setup()
    const mockOnChange = vi.fn()

    render(<SearchBar value="" onChange={mockOnChange} />)

    const input = screen.getByPlaceholderText('Search properties...')
    await user.type(input, 'test')

    expect(mockOnChange).toHaveBeenCalled()
    expect(mockOnChange).toHaveBeenLastCalledWith('t')
  })

  it('has the correct CSS classes', () => {
    render(<SearchBar value="" onChange={() => {}} />)

    const container = screen.getByPlaceholderText('Search properties...').closest('.search-bar')
    expect(container).toHaveClass('search-bar')
  })
})

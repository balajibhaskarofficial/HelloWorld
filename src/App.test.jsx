import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders Hello World text', () => {
    render(<App />)
    expect(screen.getByText('Hello World')).toBeInTheDocument()
  })

  it('renders search input', () => {
    render(<App />)
    expect(screen.getByPlaceholderText('Search Google or type a URL')).toBeInTheDocument()
  })

  it('renders search button', () => {
    render(<App />)
    expect(screen.getByText('Google Search')).toBeInTheDocument()
  })
})
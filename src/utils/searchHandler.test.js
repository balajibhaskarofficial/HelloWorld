import { describe, it, expect } from 'vitest'
import { formatQuery, buildSearchURL } from './searchHandler'

describe('searchHandler', () => {
  describe('formatQuery', () => {
    it('should trim leading and trailing whitespace', () => {
      expect(formatQuery('  hello world  ')).toBe('hello world')
    })

    it('should preserve internal spaces', () => {
      expect(formatQuery('hello   world')).toBe('hello   world')
    })

    it('should handle empty strings', () => {
      expect(formatQuery('')).toBe('')
      expect(formatQuery('   ')).toBe('')
    })

    it('should handle non-string inputs', () => {
      expect(formatQuery(null)).toBe('')
      expect(formatQuery(undefined)).toBe('')
    })
  })

  describe('buildSearchURL', () => {
    it('should build correct Google search URL', () => {
      const url = buildSearchURL('hello world')
      expect(url).toBe('https://www.google.com/search?q=hello%20world')
    })

    it('should handle special characters', () => {
      const url = buildSearchURL('hello & world!')
      expect(url).toBe('https://www.google.com/search?q=hello%20%26%20world!')
    })

    it('should redirect to Google homepage for empty queries', () => {
      expect(buildSearchURL('')).toBe('https://www.google.com')
      expect(buildSearchURL('   ')).toBe('https://www.google.com')
    })

    it('should preserve consecutive spaces', () => {
      const url = buildSearchURL('hello    world')
      expect(url).toBe('https://www.google.com/search?q=hello%20%20%20%20world')
    })
  })
})
/**
 * @jest-environment jsdom
 */

import {
  formatCurrency,
  formatNumber,
  formatPercent,
  formatDate,
  toTitleCase,
  truncate,
  isArrayOfFile,
  absoluteUrl
} from '@/lib/utils'

describe('Utility Functions', () => {
  describe('formatCurrency', () => {
    it('formats positive numbers correctly', () => {
      expect(formatCurrency(1234.56)).toBe('$1,234.56')
      expect(formatCurrency(0)).toBe('$0.00')
      expect(formatCurrency(1000000)).toBe('$1,000,000.00')
    })

    it('formats negative numbers correctly', () => {
      expect(formatCurrency(-1234.56)).toBe('-$1,234.56')
    })

    it('handles decimal places', () => {
      expect(formatCurrency(123.456)).toBe('$123.46')
      expect(formatCurrency(123.4)).toBe('$123.40')
    })
  })

  describe('formatNumber', () => {
    it('formats numbers with default options', () => {
      expect(formatNumber(1234.567)).toBe('1,234.57')
      expect(formatNumber(0)).toBe('0')
    })

    it('respects custom options', () => {
      expect(formatNumber(1234.567, { minimumFractionDigits: 4 })).toBe('1,234.5670')
      expect(formatNumber(1234.567, { style: 'currency', currency: 'USD' })).toBe('$1,234.57')
    })
  })

  describe('formatPercent', () => {
    it('formats percentages correctly', () => {
      expect(formatPercent(0.1234)).toBe('12.34%')
      expect(formatPercent(1)).toBe('100%')
      expect(formatPercent(0)).toBe('0%')
      expect(formatPercent(-0.05)).toBe('-5%')
    })
  })

  describe('formatDate', () => {
    it('formats dates correctly', () => {
      const date = new Date('2023-12-25')
      expect(formatDate(date)).toBe('December 25, 2023')
    })

    it('handles string dates', () => {
      expect(formatDate('2023-12-25')).toBe('December 25, 2023')
    })

    it('handles timestamp numbers', () => {
      expect(formatDate(1703462400000)).toBe('December 25, 2023')
    })
  })

  describe('toTitleCase', () => {
    it('converts strings to title case', () => {
      expect(toTitleCase('hello world')).toBe('Hello World')
      expect(toTitleCase('the quick brown fox')).toBe('The Quick Brown Fox')
      expect(toTitleCase('TEST')).toBe('Test')
    })

    it('handles empty strings', () => {
      expect(toTitleCase('')).toBe('')
    })
  })

  describe('truncate', () => {
    it('truncates long strings', () => {
      expect(truncate('This is a very long string', 10)).toBe('This is a ...')
    })

    it('returns original string if shorter than limit', () => {
      expect(truncate('Short', 10)).toBe('Short')
    })

    it('handles exact length', () => {
      expect(truncate('Exactly 10', 10)).toBe('Exactly 10')
    })
  })

  describe('isArrayOfFile', () => {
    it('returns true for arrays of File objects', () => {
      const files = [new File([''], 'test.txt'), new File([''], 'test2.txt')]
      expect(isArrayOfFile(files)).toBe(true)
    })

    it('returns false for non-array values', () => {
      expect(isArrayOfFile('not an array')).toBe(false)
      expect(isArrayOfFile(null)).toBe(false)
      expect(isArrayOfFile(undefined)).toBe(false)
    })

    it('returns false for arrays containing non-File objects', () => {
      const mixedArray = [new File([''], 'test.txt'), 'not a file']
      expect(isArrayOfFile(mixedArray)).toBe(false)
    })
  })

  describe('absoluteUrl', () => {
    const originalEnv = process.env.NEXT_PUBLIC_APP_URL

    beforeEach(() => {
      delete process.env.NEXT_PUBLIC_APP_URL
    })

    afterEach(() => {
      process.env.NEXT_PUBLIC_APP_URL = originalEnv
    })

    it('returns full URL when NEXT_PUBLIC_APP_URL is set', () => {
      process.env.NEXT_PUBLIC_APP_URL = 'https://example.com'
      expect(absoluteUrl('/test')).toBe('https://example.com/test')
    })

    it('returns path only when NEXT_PUBLIC_APP_URL is not set', () => {
      expect(absoluteUrl('/test')).toBe('/test')
    })

    it('handles paths with leading slash', () => {
      process.env.NEXT_PUBLIC_APP_URL = 'https://example.com'
      expect(absoluteUrl('test')).toBe('https://example.com/test')
    })
  })
})

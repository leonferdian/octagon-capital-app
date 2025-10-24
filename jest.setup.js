require('@testing-library/jest-dom')

// Mock fetch globally
global.fetch = jest.fn()

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      pathname: '/',
      query: {},
    }
  },
  useSearchParams() {
    return new URLSearchParams()
  },
}))

// Cleanup after each test
afterEach(() => {
  jest.clearAllMocks()
})

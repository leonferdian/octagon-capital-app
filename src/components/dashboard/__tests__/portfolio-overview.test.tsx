/**
 * @jest-environment jsdom
 */

import { render, screen } from '@testing-library/react'
import { PortfolioOverview } from '@/components/dashboard/portfolio-overview'

import { Icons } from '@/components/icons'

// Mock Next.js router for navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

// Mock the toast hook
jest.mock('@/components/ui/use-toast', () => ({
  useToast: () => ({
    toast: jest.fn(),
  }),
}))

describe('PortfolioOverview Component', () => {

  it('renders portfolio metrics correctly', () => {
    render(<PortfolioOverview />)

    // Check if metric titles are rendered
    expect(screen.getByText('Total Portfolio Value')).toBeInTheDocument()
    expect(screen.getByText('24h Change')).toBeInTheDocument()
    expect(screen.getByText('Assets')).toBeInTheDocument()
  })

  it('displays metric values', () => {
    render(<PortfolioOverview />)

    expect(screen.getByText('$25,000.00')).toBeInTheDocument()
    expect(screen.getByText('+$1,250.00')).toBeInTheDocument()
    expect(screen.getByText('12')).toBeInTheDocument()
  })

  it('shows trend indicators', () => {
    render(<PortfolioOverview />)

    // Check for trend indicators (green for positive changes)
    const trendElements = screen.getAllByText(/\+/)
    expect(trendElements.length).toBeGreaterThan(0)
  })

  it('renders icons for each metric', () => {
    render(<PortfolioOverview />)

    const dollarIcons = screen.getAllByTestId('dollar-icon')
    const trendingIcons = screen.getAllByTestId('trending-up-icon')
    const pieChartIcons = screen.getAllByTestId('pie-chart-icon')

    expect(dollarIcons.length).toBeGreaterThan(0)
    expect(trendingIcons.length).toBeGreaterThan(0)
    expect(pieChartIcons.length).toBeGreaterThan(0)
  })
})

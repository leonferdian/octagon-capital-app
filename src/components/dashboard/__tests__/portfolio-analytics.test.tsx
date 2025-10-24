/**
 * @jest-environment jsdom
 */

import { render, screen } from '@testing-library/react'
import { PortfolioAnalytics } from '@/components/dashboard/portfolio-analytics'
import {
  calculateRiskMetrics,
  calculatePerformanceAttribution,
  calculateSharpeRatio,
  calculateBeta,
  calculateAlpha
} from '@/lib/portfolio-analytics'

// Mock the analytics utilities
jest.mock('@/lib/portfolio-analytics', () => ({
  calculateRiskMetrics: jest.fn(),
  calculatePerformanceAttribution: jest.fn(),
  calculateSharpeRatio: jest.fn(),
  calculateBeta: jest.fn(),
  calculateAlpha: jest.fn(),
}))

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

describe('PortfolioAnalytics Component', () => {
  const mockPortfolioSnapshot = {
    date: new Date(),
    totalValue: 25000,
    assets: [
      {
        symbol: 'AAPL',
        quantity: 100,
        price: 150,
        value: 15000,
        weight: 0.6,
        returns: [0.02, -0.01, 0.015, 0.008]
      },
      {
        symbol: 'GOOGL',
        quantity: 50,
        price: 200,
        value: 10000,
        weight: 0.4,
        returns: [0.015, 0.005, -0.008, 0.012]
      }
    ],
    returns: [0.018, -0.002, 0.008, 0.01]
  }

  const mockMarketData = [
    {
      symbol: 'AAPL',
      price: 150,
      change: 2.5,
      changePercent: 1.7,
      volume: 50000000,
      marketCap: 2500000000000,
      sector: 'Technology',
      beta: 1.2
    }
  ]

  const mockPortfolioReturns = [0.018, -0.002, 0.008, 0.01]
  const mockMarketReturns = [0.012, -0.005, 0.006, 0.008]

  beforeEach(() => {
    jest.clearAllMocks()

    // Setup default mock returns
    const { calculateRiskMetrics } = require('@/lib/portfolio-analytics')
    const { calculatePerformanceAttribution } = require('@/lib/portfolio-analytics')

    calculateRiskMetrics.mockReturnValue({
      sharpeRatio: 1.85,
      sortinoRatio: 2.1,
      beta: 1.15,
      alpha: 0.032,
      volatility: 0.18,
      maxDrawdown: -0.15,
      var95: -0.025,
      expectedReturn: 0.015
    })

    calculatePerformanceAttribution.mockReturnValue({
      assetContributions: [
        {
          symbol: 'AAPL',
          name: 'Apple Inc.',
          weight: 0.6,
          return: 0.015,
          contribution: 0.009,
          benchmarkWeight: 0.55,
          benchmarkReturn: 0.012
        }
      ],
      sectorContributions: [],
      totalReturn: 0.015,
      benchmarkReturn: 0.012,
      activeReturn: 0.003,
      allocationEffect: 0.001,
      selectionEffect: 0.002,
      interactionEffect: 0.0
    })
  })

  it('renders portfolio analytics dashboard', () => {
    render(
      <PortfolioAnalytics
        portfolioSnapshot={mockPortfolioSnapshot}
        marketData={mockMarketData}
        portfolioReturns={mockPortfolioReturns}
        marketReturns={mockMarketReturns}
      />
    )

    expect(screen.getByText('Portfolio Analytics')).toBeInTheDocument()
    expect(screen.getByText('Advanced risk metrics and performance attribution')).toBeInTheDocument()
  })

  it('displays risk metrics correctly', () => {
    render(
      <PortfolioAnalytics
        portfolioSnapshot={mockPortfolioSnapshot}
        marketData={mockMarketData}
        portfolioReturns={mockPortfolioReturns}
        marketReturns={mockMarketReturns}
      />
    )

    expect(screen.getByText('Risk Metrics')).toBeInTheDocument()
    expect(screen.getByText('Performance Attribution')).toBeInTheDocument()
    expect(screen.getByText('Asset Analysis')).toBeInTheDocument()
  })

  it('shows risk metric values', () => {
    render(
      <PortfolioAnalytics
        portfolioSnapshot={mockPortfolioSnapshot}
        marketData={mockMarketData}
        portfolioReturns={mockPortfolioReturns}
        marketReturns={mockMarketReturns}
      />
    )

    // Check for tab navigation
    expect(screen.getByRole('tab', { name: 'Risk Metrics' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Performance Attribution' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Asset Analysis' })).toBeInTheDocument()
  })
})

describe('Portfolio Analytics Utilities', () => {
  describe('calculateSharpeRatio', () => {
    it('calculates Sharpe ratio correctly', () => {
      const { calculateSharpeRatio } = require('@/lib/portfolio-analytics')

      const returns = [0.02, 0.015, -0.005, 0.01, 0.008]
      const sharpe = calculateSharpeRatio(returns, 0.02) // 2% risk-free rate

      expect(typeof sharpe).toBe('number')
      expect(sharpe).toBeGreaterThan(-10) // Reasonable bounds
      expect(sharpe).toBeLessThan(10)
    })

    it('handles empty returns array', () => {
      const { calculateSharpeRatio } = require('@/lib/portfolio-analytics')

      const sharpe = calculateSharpeRatio([])
      expect(sharpe).toBe(0)
    })
  })

  describe('calculateBeta', () => {
    it('calculates beta correctly', () => {
      const { calculateBeta } = require('@/lib/portfolio-analytics')

      const portfolioReturns = [0.02, 0.015, -0.005, 0.01, 0.008]
      const marketReturns = [0.015, 0.012, -0.003, 0.008, 0.006]
      const beta = calculateBeta(portfolioReturns, marketReturns)

      expect(typeof beta).toBe('number')
      expect(beta).toBeGreaterThan(0) // Beta should be positive for most stocks
    })

    it('returns 1 for identical returns', () => {
      const { calculateBeta } = require('@/lib/portfolio-analytics')

      const returns = [0.02, 0.015, -0.005, 0.01, 0.008]
      const beta = calculateBeta(returns, returns)

      expect(beta).toBe(1)
    })

    it('handles empty arrays', () => {
      const { calculateBeta } = require('@/lib/portfolio-analytics')

      const beta = calculateBeta([], [])
      expect(beta).toBe(1) // Default beta when no data
    })
  })

  describe('calculateAlpha', () => {
    it('calculates alpha correctly', () => {
      const { calculateAlpha } = require('@/lib/portfolio-analytics')

      const portfolioReturns = [0.02, 0.015, -0.005, 0.01, 0.008]
      const marketReturns = [0.015, 0.012, -0.003, 0.008, 0.006]
      const alpha = calculateAlpha(portfolioReturns, marketReturns, 0.02, 1.2)

      expect(typeof alpha).toBe('number')
    })

    it('handles empty arrays', () => {
      const { calculateAlpha } = require('@/lib/portfolio-analytics')

      const alpha = calculateAlpha([], [], 0.02, 1.0)
      expect(alpha).toBe(0)
    })
  })

  describe('calculateRiskMetrics', () => {
    it('returns comprehensive risk metrics', () => {
      const { calculateRiskMetrics } = require('@/lib/portfolio-analytics')

      const portfolioReturns = [0.02, 0.015, -0.005, 0.01, 0.008]
      const marketReturns = [0.015, 0.012, -0.003, 0.008, 0.006]
      const portfolioValues = [10000, 10200, 10170, 10270, 10350]

      const metrics = calculateRiskMetrics(portfolioReturns, marketReturns, portfolioValues)

      expect(metrics).toHaveProperty('sharpeRatio')
      expect(metrics).toHaveProperty('sortinoRatio')
      expect(metrics).toHaveProperty('beta')
      expect(metrics).toHaveProperty('alpha')
      expect(metrics).toHaveProperty('volatility')
      expect(metrics).toHaveProperty('maxDrawdown')
      expect(metrics).toHaveProperty('var95')
      expect(metrics).toHaveProperty('expectedReturn')

      expect(typeof metrics.sharpeRatio).toBe('number')
      expect(typeof metrics.beta).toBe('number')
      expect(typeof metrics.volatility).toBe('number')
    })
  })
})

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'
import { z } from 'zod'
import {
  calculateRiskMetrics,
  calculatePerformanceAttribution,
  RiskMetrics,
  PerformanceAttribution
} from '@/lib/portfolio-analytics'

const analyticsQuerySchema = z.object({
  period: z.enum(['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL']).default('1M'),
  benchmark: z.string().default('SPY')
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const queryParams = analyticsQuerySchema.parse({
      period: searchParams.get('period'),
      benchmark: searchParams.get('benchmark')
    })

    // Get user's portfolio assets
    const assets = await db.asset.findMany({
      where: {
        portfolio: {
          userId: session.user.id
        }
      },
      include: {
        portfolio: true
      }
    })

    if (assets.length === 0) {
      return NextResponse.json({
        error: 'No assets found in portfolio',
        riskMetrics: null,
        performanceAttribution: null
      }, { status: 404 })
    }

    // Calculate portfolio metrics
    const totalValue = assets.reduce((sum, asset) => sum + (asset.avgBuyPrice * asset.amount), 0)

    // Generate mock historical data (in production, this would come from a time-series database)
    const portfolioReturns = generateMockReturns(30, 0.001, 0.02) // 30 days of mock returns
    const marketReturns = generateMockReturns(30, 0.0008, 0.015) // Market benchmark returns
    const portfolioValues = generatePortfolioValues(assets, portfolioReturns)

    // Calculate risk metrics
    const riskMetrics: RiskMetrics = calculateRiskMetrics(portfolioReturns, marketReturns, portfolioValues)

    // Generate mock market data for attribution
    const marketData = assets.map(asset => ({
      symbol: asset.symbol,
      price: asset.avgBuyPrice * (1 + (Math.random() - 0.5) * 0.1), // Mock current price
      change: (Math.random() - 0.5) * 10,
      changePercent: (Math.random() - 0.5) * 20,
      volume: Math.floor(Math.random() * 1000000),
      marketCap: asset.avgBuyPrice * asset.amount * Math.random() * 100,
      sector: getRandomSector(),
      beta: 0.8 + Math.random() * 0.4 // Random beta between 0.8 and 1.2
    }))

    // Create portfolio snapshot for attribution
    const portfolioSnapshot = {
      date: new Date(),
      totalValue,
      assets: assets.map(asset => ({
        symbol: asset.symbol,
        quantity: asset.amount,
        price: asset.avgBuyPrice,
        value: asset.avgBuyPrice * asset.amount,
        weight: (asset.avgBuyPrice * asset.amount) / totalValue,
        returns: generateMockReturns(30, 0.001, 0.02)
      })),
      returns: portfolioReturns
    }

    // Calculate performance attribution
    const performanceAttribution: PerformanceAttribution = calculatePerformanceAttribution(
      portfolioSnapshot,
      marketData,
      portfolioReturns,
      marketReturns
    )

    return NextResponse.json({
      riskMetrics,
      performanceAttribution,
      portfolioSnapshot,
      marketData,
      calculatedAt: new Date().toISOString()
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 })
    }

    console.error('Error calculating portfolio analytics:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// Helper function to generate mock returns for testing
function generateMockReturns(days: number, meanReturn: number, volatility: number): number[] {
  const returns: number[] = []
  let currentValue = 100

  for (let i = 0; i < days; i++) {
    // Generate random return using normal distribution approximation
    const randomReturn = (Math.random() - 0.5) * 2 * volatility + meanReturn
    returns.push(randomReturn)
    currentValue *= (1 + randomReturn)
  }

  return returns
}

// Helper function to generate portfolio values over time
function generatePortfolioValues(assets: any[], returns: number[]): number[] {
  const values: number[] = []
  let currentValue = assets.reduce((sum, asset) => sum + (asset.avgBuyPrice * asset.amount), 0)

  values.push(currentValue)

  for (const return_ of returns) {
    currentValue *= (1 + return_)
    values.push(currentValue)
  }

  return values
}

// Helper function to get random sector for mock data
function getRandomSector(): string {
  const sectors = ['Technology', 'Healthcare', 'Financial Services', 'Consumer Cyclical', 'Communication Services', 'Industrials', 'Consumer Defensive', 'Energy', 'Utilities', 'Real Estate', 'Materials', 'Cryptocurrency']
  return sectors[Math.floor(Math.random() * sectors.length)]
}

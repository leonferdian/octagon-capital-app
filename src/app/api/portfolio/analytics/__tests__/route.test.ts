/**
 * @jest-environment node
 */

import { NextRequest } from 'next/server'
import { GET } from '@/app/api/portfolio/analytics/route'

// Mock NextAuth
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}))

// Mock database
jest.mock('@/lib/db', () => ({
  db: {
    asset: {
      findMany: jest.fn(),
    },
  },
}))

// Mock auth options
jest.mock('@/lib/auth', () => ({
  authOptions: {},
}))

import { getServerSession } from 'next-auth'
import { db } from '@/lib/db'

const mockGetServerSession = getServerSession as jest.MockedFunction<typeof getServerSession>
const mockDbAssetFindMany = db.asset.findMany as jest.MockedFunction<typeof db.asset.findMany>

describe('/api/portfolio/analytics', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('GET /api/portfolio/analytics', () => {
    it('returns analytics data for authenticated user', async () => {
      const mockAssets = [
        {
          id: '1',
          name: 'Apple Inc.',
          symbol: 'AAPL',
          amount: 100,
          avgBuyPrice: 150.00,
          portfolioId: 'portfolio-1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'Microsoft Corporation',
          symbol: 'MSFT',
          amount: 50,
          avgBuyPrice: 200.00,
          portfolioId: 'portfolio-1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]

      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue(mockAssets)

      const request = new NextRequest('http://localhost:3000/api/portfolio/analytics?period=1M&benchmark=SPY')

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toHaveProperty('riskMetrics')
      expect(data).toHaveProperty('performanceAttribution')
      expect(data).toHaveProperty('portfolioSnapshot')
      expect(data).toHaveProperty('marketData')
      expect(data).toHaveProperty('calculatedAt')

      // Check risk metrics structure
      expect(data.riskMetrics).toHaveProperty('sharpeRatio')
      expect(data.riskMetrics).toHaveProperty('beta')
      expect(data.riskMetrics).toHaveProperty('alpha')
      expect(data.riskMetrics).toHaveProperty('volatility')

      // Check performance attribution structure
      expect(data.performanceAttribution).toHaveProperty('assetContributions')
      expect(data.performanceAttribution).toHaveProperty('totalReturn')
      expect(data.performanceAttribution).toHaveProperty('benchmarkReturn')
      expect(data.performanceAttribution).toHaveProperty('activeReturn')
    })

    it('returns 401 for unauthenticated user', async () => {
      mockGetServerSession.mockResolvedValue(null)

      const request = new NextRequest('http://localhost:3000/api/portfolio/analytics')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('returns 404 when no assets found', async () => {
      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue([])

      const request = new NextRequest('http://localhost:3000/api/portfolio/analytics')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(404)
      expect(data.error).toBe('No assets found in portfolio')
      expect(data.riskMetrics).toBeNull()
      expect(data.performanceAttribution).toBeNull()
    })

    it('validates query parameters', async () => {
      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue([])

      // Test invalid period
      const request = new NextRequest('http://localhost:3000/api/portfolio/analytics?period=INVALID')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBeDefined()
    })

    it('calculates correct portfolio value', async () => {
      const mockAssets = [
        {
          id: '1',
          name: 'Apple Inc.',
          symbol: 'AAPL',
          amount: 100,
          avgBuyPrice: 150.00,
          portfolioId: 'portfolio-1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]

      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue(mockAssets)

      const request = new NextRequest('http://localhost:3000/api/portfolio/analytics')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)

      // Portfolio value should be 100 * 150 = 15000
      expect(data.portfolioSnapshot.totalValue).toBe(15000)
      expect(data.portfolioSnapshot.assets).toHaveLength(1)
      expect(data.portfolioSnapshot.assets[0].symbol).toBe('AAPL')
      expect(data.portfolioSnapshot.assets[0].value).toBe(15000)
    })

    it('includes timestamp in response', async () => {
      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue([])

      const request = new NextRequest('http://localhost:3000/api/portfolio/analytics')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.calculatedAt).toBeDefined()
      expect(new Date(data.calculatedAt)).toBeInstanceOf(Date)
    })

    it('handles database errors gracefully', async () => {
      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockRejectedValue(new Error('Database connection failed'))

      const request = new NextRequest('http://localhost:3000/api/portfolio/analytics')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toBe('Internal server error')
    })
  })
})

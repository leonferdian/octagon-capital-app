/**
 * @jest-environment node
 */

import { NextRequest } from 'next/server'
import { POST } from '@/app/api/portfolio/rebalance/route'
import { GET, PUT, DELETE } from '@/app/api/assets/[id]/route'

// Mock NextAuth
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}))

// Mock database
jest.mock('@/lib/db', () => ({
  db: {
    asset: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    portfolio: {
      findUnique: jest.fn(),
      create: jest.fn(),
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
const mockDbAssetFindUnique = db.asset.findUnique as jest.MockedFunction<typeof db.asset.findUnique>
const mockDbAssetUpdate = db.asset.update as jest.MockedFunction<typeof db.asset.update>
const mockDbAssetDelete = db.asset.delete as jest.MockedFunction<typeof db.asset.delete>

describe('/api/portfolio/rebalance', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/portfolio/rebalance', () => {
    it('returns rebalancing suggestions for authenticated user', async () => {
      const mockAssets = [
        {
          id: '1',
          name: 'Bitcoin',
          symbol: 'BTC',
          amount: 0.5,
          avgBuyPrice: 40000,
          portfolioId: 'portfolio-1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'Ethereum',
          symbol: 'ETH',
          amount: 2,
          avgBuyPrice: 2000,
          portfolioId: 'portfolio-1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]

      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue(mockAssets)

      const requestBody = {
        targetAllocations: {
          BTC: 60,
          ETH: 40,
        }
      }

      const request = new NextRequest('http://localhost:3000/api/portfolio/rebalance', {
        method: 'POST',
        body: JSON.stringify(requestBody),
        headers: {
          'content-type': 'application/json',
        },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toHaveProperty('currentAllocations')
      expect(data).toHaveProperty('targetAllocations')
      expect(data).toHaveProperty('totalValue')
      expect(data).toHaveProperty('suggestions')
      expect(data).toHaveProperty('projectedAllocations')
      expect(data).toHaveProperty('summary')

      // Check that calculations are correct
      expect(data.totalValue).toBe(24000) // (0.5 * 40000) + (2 * 2000)
    })

    it('returns 401 for unauthenticated user', async () => {
      mockGetServerSession.mockResolvedValue(null)

      const request = new NextRequest('http://localhost:3000/api/portfolio/rebalance', {
        method: 'POST',
        body: JSON.stringify({}),
        headers: {
          'content-type': 'application/json',
        },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('validates target allocations sum to 100%', async () => {
      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue([])

      const requestBody = {
        targetAllocations: {
          BTC: 60,
          ETH: 50, // Sum = 110%, should fail
        }
      }

      const request = new NextRequest('http://localhost:3000/api/portfolio/rebalance', {
        method: 'POST',
        body: JSON.stringify(requestBody),
        headers: {
          'content-type': 'application/json',
        },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBeDefined()
    })

    it('returns 404 when no assets found', async () => {
      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue([])

      const requestBody = {
        targetAllocations: {
          BTC: 60,
          ETH: 40,
        }
      }

      const request = new NextRequest('http://localhost:3000/api/portfolio/rebalance', {
        method: 'POST',
        body: JSON.stringify(requestBody),
        headers: {
          'content-type': 'application/json',
        },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(404)
      expect(data.error).toBe('No assets found in portfolio')
    })

    it('calculates correct rebalancing suggestions', async () => {
      const mockAssets = [
        {
          id: '1',
          name: 'Bitcoin',
          symbol: 'BTC',
          amount: 1,
          avgBuyPrice: 20000,
          portfolioId: 'portfolio-1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]

      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindMany.mockResolvedValue(mockAssets)

      const requestBody = {
        targetAllocations: {
          BTC: 100, // Current allocation is 100%, target is 100%
        }
      }

      const request = new NextRequest('http://localhost:3000/api/portfolio/rebalance', {
        method: 'POST',
        body: JSON.stringify(requestBody),
        headers: {
          'content-type': 'application/json',
        },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.suggestions).toHaveLength(0) // No rebalancing needed
      expect(data.summary.assetsNeedingRebalance).toBe(0)
    })
  })
})

describe('/api/assets/[id]', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('GET /api/assets/[id]', () => {
    it('returns asset for authenticated user', async () => {
      const mockAsset = {
        id: '1',
        name: 'Bitcoin',
        symbol: 'BTC',
        amount: 1,
        avgBuyPrice: 20000,
        portfolioId: 'portfolio-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindUnique.mockResolvedValue(mockAsset)

      const request = new NextRequest('http://localhost:3000/api/assets/1')
      const response = await GET(request, { params: { id: '1' } })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toEqual(mockAsset)
    })

    it('returns 404 for non-existent asset', async () => {
      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindUnique.mockResolvedValue(null)

      const request = new NextRequest('http://localhost:3000/api/assets/999')
      const response = await GET(request, { params: { id: '999' } })

      expect(response.status).toBe(404)
    })
  })

  describe('PUT /api/assets/[id]', () => {
    it('updates asset for authenticated user', async () => {
      const mockAsset = {
        id: '1',
        name: 'Bitcoin',
        symbol: 'BTC',
        amount: 1,
        avgBuyPrice: 20000,
        portfolioId: 'portfolio-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindUnique.mockResolvedValue(mockAsset)
      mockDbAssetUpdate.mockResolvedValue({ ...mockAsset, amount: 2 })

      const request = new NextRequest('http://localhost:3000/api/assets/1', {
        method: 'PUT',
        body: JSON.stringify({ amount: 2 }),
        headers: {
          'content-type': 'application/json',
        },
      })

      const response = await PUT(request, { params: { id: '1' } })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.amount).toBe(2)
      expect(mockDbAssetUpdate).toHaveBeenCalledWith({
        where: { id: '1' },
        data: { amount: 2 },
      })
    })
  })

  describe('DELETE /api/assets/[id]', () => {
    it('deletes asset for authenticated user', async () => {
      const mockAsset = {
        id: '1',
        name: 'Bitcoin',
        symbol: 'BTC',
        amount: 1,
        avgBuyPrice: 20000,
        portfolioId: 'portfolio-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetFindUnique.mockResolvedValue(mockAsset)
      mockDbAssetDelete.mockResolvedValue(mockAsset)

      const request = new NextRequest('http://localhost:3000/api/assets/1', {
        method: 'DELETE',
      })

      const response = await DELETE(request, { params: { id: '1' } })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toEqual(mockAsset)
      expect(mockDbAssetDelete).toHaveBeenCalledWith({
        where: { id: '1' },
      })
    })
  })
})

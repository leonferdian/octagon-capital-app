/**
 * @jest-environment jsdom
 */

import { NextRequest } from 'next/server'
import { GET, POST } from '@/app/api/assets/route'

// Mock NextAuth
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}))

// Mock database
jest.mock('@/lib/db', () => ({
  db: {
    asset: {
      findMany: jest.fn(),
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
const mockDbAssetCreate = db.asset.create as jest.MockedFunction<typeof db.asset.create>

describe('/api/assets', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('GET /api/assets', () => {
    it('returns assets for authenticated user', async () => {
      const mockAssets = [
        {
          id: '1',
          name: 'Apple Inc.',
          symbol: 'AAPL',
          amount: 10,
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

      const request = new NextRequest('http://localhost:3000/api/assets')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toEqual(mockAssets)
      expect(mockDbAssetFindMany).toHaveBeenCalledWith({
        where: {
          userId: 'user-1',
        },
        orderBy: {
          createdAt: 'desc',
        },
      })
    })

    it('returns 401 for unauthenticated user', async () => {
      mockGetServerSession.mockResolvedValue(null)

      const request = new NextRequest('http://localhost:3000/api/assets')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })
  })

  describe('POST /api/assets', () => {
    it('creates a new asset for authenticated user', async () => {
      const newAsset = {
        name: 'Tesla Inc.',
        symbol: 'TSLA',
        amount: 5,
        avgBuyPrice: 250.00,
      }

      const createdAsset = {
        id: 'asset-1',
        ...newAsset,
        portfolioId: 'portfolio-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      mockDbAssetCreate.mockResolvedValue(createdAsset)

      const request = new NextRequest('http://localhost:3000/api/assets', {
        method: 'POST',
        body: JSON.stringify(newAsset),
        headers: {
          'content-type': 'application/json',
        },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data).toEqual(createdAsset)
      expect(mockDbAssetCreate).toHaveBeenCalledWith({
        data: {
          ...newAsset,
          userId: 'user-1',
          symbol: 'TSLA', // Should be uppercase
        },
      })
    })

    it('returns 401 for unauthenticated user', async () => {
      mockGetServerSession.mockResolvedValue(null)

      const request = new NextRequest('http://localhost:3000/api/assets', {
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

    it('validates required fields', async () => {
      mockGetServerSession.mockResolvedValue({
        user: { id: 'user-1' },
      } as any)

      const request = new NextRequest('http://localhost:3000/api/assets', {
        method: 'POST',
        body: JSON.stringify({
          name: '', // Invalid: empty name
        }),
        headers: {
          'content-type': 'application/json',
        },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBeDefined()
    })
  })
})

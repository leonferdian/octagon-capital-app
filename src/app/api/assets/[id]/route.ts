import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'
import { z } from 'zod'

const updateAssetSchema = z.object({
  name: z.string().min(1, 'Asset name is required').optional(),
  symbol: z.string().min(1, 'Symbol is required').toUpperCase().optional(),
  type: z.enum(['stock', 'crypto', 'etf', 'bond', 'cash']).optional(),
  quantity: z.number().positive('Quantity must be positive').optional(),
  purchasePrice: z.number().positive('Purchase price must be positive').optional(),
  purchaseDate: z.string().datetime('Invalid date format').optional(),
  currentPrice: z.number().positive().optional(),
  notes: z.string().optional()
})

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const asset = await db.asset.findFirst({
      where: {
        id: params.id,
        userId: session.user.id
      }
    })

    if (!asset) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 })
    }

    return NextResponse.json(asset)
  } catch (error) {
    console.error('Error fetching asset:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = updateAssetSchema.parse(body)

    // Check if asset exists and belongs to user
    const existingAsset = await db.asset.findFirst({
      where: {
        id: params.id,
        userId: session.user.id
      }
    })

    if (!existingAsset) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 })
    }

    const updatedAsset = await db.asset.update({
      where: {
        id: params.id
      },
      data: {
        ...validatedData,
        ...(validatedData.symbol && { symbol: validatedData.symbol.toUpperCase() })
      }
    })

    return NextResponse.json(updatedAsset)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }

    console.error('Error updating asset:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if asset exists and belongs to user
    const existingAsset = await db.asset.findFirst({
      where: {
        id: params.id,
        userId: session.user.id
      }
    })

    if (!existingAsset) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 })
    }

    await db.asset.delete({
      where: {
        id: params.id
      }
    })

    return NextResponse.json({ message: 'Asset deleted successfully' })
  } catch (error) {
    console.error('Error deleting asset:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

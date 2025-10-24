import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'
import { z } from 'zod'

const rebalanceSchema = z.object({
  targetAllocations: z.record(z.string(), z.number()).refine(
    (allocations) => {
      const total = Object.values(allocations).reduce((sum, value) => sum + value, 0)
      return Math.abs(total - 100) < 0.01 // Allow for small floating point errors
    },
    'Target allocations must sum to 100%'
  )
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { targetAllocations } = rebalanceSchema.parse(body)

    // Get user's assets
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
      return NextResponse.json({ error: 'No assets found in portfolio' }, { status: 404 })
    }

    // Calculate current portfolio value and allocations
    const totalValue = assets.reduce((sum, asset) => sum + (asset.avgBuyPrice * asset.amount), 0)

    const currentAllocations = assets.reduce((acc, asset) => {
      const value = asset.avgBuyPrice * asset.amount
      const percentage = totalValue > 0 ? (value / totalValue) * 100 : 0
      acc[asset.symbol] = percentage
      return acc
    }, {} as Record<string, number>)

    // Calculate rebalancing suggestions
    const suggestions = assets.map(asset => {
      const currentValue = asset.avgBuyPrice * asset.amount
      const currentPercentage = totalValue > 0 ? (currentValue / totalValue) * 100 : 0
      const targetPercentage = targetAllocations[asset.symbol] || 0
      const difference = targetPercentage - currentPercentage

      // Calculate suggested trades
      let suggestedAction = 'hold'
      let suggestedAmount = 0
      let suggestedValue = 0

      if (Math.abs(difference) > 1) { // Only suggest rebalancing if difference > 1%
        if (difference > 0) {
          suggestedAction = 'buy'
          suggestedValue = (difference / 100) * totalValue - currentValue
          suggestedAmount = suggestedValue / asset.avgBuyPrice
        } else {
          suggestedAction = 'sell'
          suggestedValue = Math.abs(difference / 100) * totalValue
          suggestedAmount = suggestedValue / asset.avgBuyPrice
        }
      }

      return {
        assetId: asset.id,
        symbol: asset.symbol,
        name: asset.name,
        currentValue: Math.round(currentValue * 100) / 100,
        currentPercentage: Math.round(currentPercentage * 100) / 100,
        targetPercentage: Math.round(targetPercentage * 100) / 100,
        difference: Math.round(difference * 100) / 100,
        suggestedAction,
        suggestedAmount: Math.round(suggestedAmount * 10000) / 10000, // Round to 4 decimal places
        suggestedValue: Math.round(suggestedValue * 100) / 100
      }
    })

    // Filter out assets with no suggested action
    const activeSuggestions = suggestions.filter(s => s.suggestedAction !== 'hold')

    // Calculate portfolio metrics after rebalancing
    const projectedAllocations = assets.map(asset => {
      const targetPercentage = targetAllocations[asset.symbol] || 0
      return {
        symbol: asset.symbol,
        projectedPercentage: targetPercentage
      }
    })

    return NextResponse.json({
      currentAllocations,
      targetAllocations,
      totalValue: Math.round(totalValue * 100) / 100,
      suggestions: activeSuggestions,
      projectedAllocations,
      summary: {
        totalAssets: assets.length,
        assetsNeedingRebalance: activeSuggestions.length,
        totalRebalanceValue: Math.round(activeSuggestions.reduce((sum, s) => sum + Math.abs(s.suggestedValue), 0) * 100) / 100
      }
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 })
    }

    console.error('Error calculating rebalancing:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

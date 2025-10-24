'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Icons } from '@/components/icons'
import { useToast } from '@/components/ui/use-toast'

interface Asset {
  id: string
  name: string
  symbol: string
  amount: number
  avgBuyPrice: number
  portfolioId: string
  createdAt: string
  updatedAt: string
}

interface RebalancingSuggestion {
  assetId: string
  symbol: string
  name: string
  currentValue: number
  currentPercentage: number
  targetPercentage: number
  difference: number
  suggestedAction: 'buy' | 'sell' | 'hold'
  suggestedAmount: number
  suggestedValue: number
}

interface PortfolioRebalanceData {
  currentAllocations: Record<string, number>
  targetAllocations: Record<string, number>
  totalValue: number
  suggestions: RebalancingSuggestion[]
  projectedAllocations: Array<{ symbol: string; projectedPercentage: number }>
  summary: {
    totalAssets: number
    assetsNeedingRebalance: number
    totalRebalanceValue: number
  }
}

const PRESET_ALLOCATIONS = {
  conservative: {
    'Large Cap Stocks': 40,
    'Bonds': 50,
    'Cash': 10
  },
  balanced: {
    'Large Cap Stocks': 50,
    'Small Cap Stocks': 15,
    'International Stocks': 15,
    'Bonds': 15,
    'Cash': 5
  },
  aggressive: {
    'Large Cap Stocks': 45,
    'Small Cap Stocks': 25,
    'International Stocks': 20,
    'Bonds': 5,
    'Cash': 5
  },
  crypto_focused: {
    'Bitcoin': 40,
    'Ethereum': 30,
    'Large Cap Stocks': 15,
    'Bonds': 10,
    'Cash': 5
  }
}

export default function PortfolioRebalancePage() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCalculating, setIsCalculating] = useState(false)
  const [rebalanceData, setRebalanceData] = useState<PortfolioRebalanceData | null>(null)
  const [targetAllocations, setTargetAllocations] = useState<Record<string, string>>({})
  const [selectedPreset, setSelectedPreset] = useState<string>('')
  const { toast } = useToast()

  useEffect(() => {
    fetchAssets()
  }, [])

  const fetchAssets = async () => {
    try {
      const response = await fetch('/api/assets')
      if (response.ok) {
        const data = await response.json()
        setAssets(data)

        // Initialize target allocations based on current assets
        const initialTargets: Record<string, string> = {}
        data.forEach((asset: Asset) => {
          initialTargets[asset.symbol] = '0'
        })
        setTargetAllocations(initialTargets)
      } else {
        toast({
          title: 'Error',
          description: 'Failed to fetch assets',
          type: 'destructive'
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch assets',
        type: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const applyPreset = (presetKey: string) => {
    const preset = PRESET_ALLOCATIONS[presetKey as keyof typeof PRESET_ALLOCATIONS]
    if (preset) {
      const newTargets: Record<string, string> = {}
      Object.entries(preset).forEach(([symbol, percentage]) => {
        newTargets[symbol] = percentage.toString()
      })

      // Also set targets for existing assets not in preset
      assets.forEach(asset => {
        if (!newTargets[asset.symbol]) {
          newTargets[asset.symbol] = '0'
        }
      })

      setTargetAllocations(newTargets)
      setSelectedPreset(presetKey)
    }
  }

  const calculateRebalancing = async () => {
    setIsCalculating(true)

    // Convert string percentages to numbers
    const numericTargets: Record<string, number> = {}
    Object.entries(targetAllocations).forEach(([symbol, percentage]) => {
      numericTargets[symbol] = parseFloat(percentage) || 0
    })

    try {
      const response = await fetch('/api/portfolio/rebalance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ targetAllocations: numericTargets })
      })

      if (response.ok) {
        const data = await response.json()
        setRebalanceData(data)
      } else {
        const error = await response.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to calculate rebalancing',
          type: 'destructive'
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to calculate rebalancing',
        type: 'destructive'
      })
    } finally {
      setIsCalculating(false)
    }
  }

  const updateTargetAllocation = (symbol: string, value: string) => {
    setTargetAllocations(prev => ({
      ...prev,
      [symbol]: value
    }))
  }

  const totalTargetPercentage = Object.values(targetAllocations).reduce((sum, val) => sum + (parseFloat(val) || 0), 0)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Icons.Loader className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolio Rebalancing</h1>
          <p className="text-muted-foreground">
            Optimize your portfolio allocation for better risk-adjusted returns
          </p>
        </div>
      </div>

      {/* Preset Allocations */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Setup</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-2 md:grid-cols-4">
              {Object.entries(PRESET_ALLOCATIONS).map(([key, allocation]) => (
                <Button
                  key={key}
                  variant={selectedPreset === key ? "default" : "outline"}
                  onClick={() => applyPreset(key)}
                  className="justify-start"
                >
                  {key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' ')}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Target Allocations */}
      <Card>
        <CardHeader>
          <CardTitle>Set Target Allocations (%)</CardTitle>
          <p className="text-sm text-muted-foreground">
            Total: {totalTargetPercentage.toFixed(1)}% {totalTargetPercentage !== 100 && '(Should equal 100%)'}
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assets.map(asset => (
              <div key={asset.id} className="flex items-center space-x-4">
                <div className="flex-1">
                  <Label className="text-sm font-medium">
                    {asset.name} ({asset.symbol})
                  </Label>
                </div>
                <div className="w-24">
                  <Input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={targetAllocations[asset.symbol] || ''}
                    onChange={(e) => updateTargetAllocation(asset.symbol, e.target.value)}
                    placeholder="0.0"
                  />
                </div>
                <div className="w-16 text-sm text-muted-foreground">
                  %
                </div>
              </div>
            ))}

            <div className="pt-4 border-t">
              <Button
                onClick={calculateRebalancing}
                disabled={isCalculating || totalTargetPercentage !== 100}
                className="w-full"
              >
                {isCalculating ? (
                  <>
                    <Icons.Loader className="mr-2 h-4 w-4 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  'Calculate Rebalancing'
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rebalancing Results */}
      {rebalanceData && (
        <>
          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
                <Icons.dollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${rebalanceData.totalValue.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Assets to Rebalance</CardTitle>
                <Icons.Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{rebalanceData.summary.assetsNeedingRebalance}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Rebalance Value</CardTitle>
                <Icons.TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${rebalanceData.summary.totalRebalanceValue.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rebalance Impact</CardTitle>
                <Icons.Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {((rebalanceData.summary.totalRebalanceValue / rebalanceData.totalValue) * 100).toFixed(1)}%
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Rebalancing Suggestions */}
          <Card>
            <CardHeader>
              <CardTitle>Rebalancing Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              {rebalanceData.suggestions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Icons.CheckCircle className="mx-auto h-12 w-12 mb-4 text-green-500" />
                  <p>Your portfolio is already well-balanced!</p>
                  <p className="text-sm">No rebalancing actions needed at this time.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {rebalanceData.suggestions.map(suggestion => (
                    <div key={suggestion.assetId} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className={`h-3 w-3 rounded-full ${
                            suggestion.symbol.includes('BTC') || suggestion.symbol.includes('ETH') ? 'bg-purple-500' : 'bg-blue-500'
                          }`} />
                          <div>
                            <h3 className="font-semibold">{suggestion.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {suggestion.symbol}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="text-center mx-4">
                        <div className="text-sm text-muted-foreground">Current</div>
                        <div className="font-semibold">{suggestion.currentPercentage}%</div>
                      </div>

                      <div className="text-center mx-4">
                        <div className="text-sm text-muted-foreground">Target</div>
                        <div className="font-semibold">{suggestion.targetPercentage}%</div>
                      </div>

                      <div className="text-center mx-4">
                        <div className="text-sm text-muted-foreground">Action</div>
                        <div className={`font-semibold ${
                          suggestion.suggestedAction === 'buy' ? 'text-green-500' :
                          suggestion.suggestedAction === 'sell' ? 'text-red-500' : 'text-gray-500'
                        }`}>
                          {suggestion.suggestedAction === 'buy' ? 'Buy' :
                           suggestion.suggestedAction === 'sell' ? 'Sell' : 'Hold'}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-semibold">
                          {suggestion.suggestedAction === 'buy' ? '+' : suggestion.suggestedAction === 'sell' ? '-' : ''}
                          ${Math.abs(suggestion.suggestedValue).toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {Math.abs(suggestion.suggestedAmount).toFixed(4)} shares
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

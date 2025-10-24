'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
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

export default function PortfolioPage() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddingAsset, setIsAddingAsset] = useState(false)
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null)
  const { toast } = useToast()

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    amount: '',
    avgBuyPrice: ''
  })

  useEffect(() => {
    fetchAssets()
  }, [])

  const fetchAssets = async () => {
    try {
      const response = await fetch('/api/assets')
      if (response.ok) {
        const data = await response.json()
        setAssets(data)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const assetData = {
      ...formData,
      amount: parseFloat(formData.amount),
      avgBuyPrice: parseFloat(formData.avgBuyPrice)
    }

    try {
      const url = editingAsset ? `/api/assets/${editingAsset.id}` : '/api/assets'
      const method = editingAsset ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(assetData)
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: editingAsset ? 'Asset updated successfully' : 'Asset added successfully'
        })
        resetForm()
        fetchAssets()
      } else {
        const error = await response.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to save asset',
          type: 'destructive'
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save asset',
        type: 'destructive'
      })
    }
  }

  const handleEdit = (asset: Asset) => {
    setEditingAsset(asset)
    setFormData({
      name: asset.name,
      symbol: asset.symbol,
      amount: asset.amount.toString(),
      avgBuyPrice: asset.avgBuyPrice.toString()
    })
  }

  const handleDelete = async (assetId: string) => {
    if (!confirm('Are you sure you want to delete this asset?')) return

    try {
      const response = await fetch(`/api/assets/${assetId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Asset deleted successfully'
        })
        fetchAssets()
      } else {
        toast({
          title: 'Error',
          description: 'Failed to delete asset',
          type: 'destructive'
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete asset',
        type: 'destructive'
      })
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      symbol: '',
      amount: '',
      avgBuyPrice: ''
    })
    setEditingAsset(null)
    setIsAddingAsset(false)
  }

  const totalValue = assets.reduce((sum, asset) =>
    sum + asset.avgBuyPrice * asset.amount, 0
  )

  const totalInvested = assets.reduce((sum, asset) =>
    sum + asset.avgBuyPrice * asset.amount, 0
  )

  const totalGainLoss = totalValue - totalInvested
  const totalGainLossPercent = totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0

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
          <h1 className="text-3xl font-bold tracking-tight">Portfolio Management</h1>
          <p className="text-muted-foreground">
            Manage your investment assets and track performance
          </p>
        </div>
        <Button onClick={() => setIsAddingAsset(true)}>
          <Icons.plus className="mr-2 h-4 w-4" />
          Add Asset
        </Button>
      </div>

      {/* Portfolio Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <Icons.dollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <Icons.portfolio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalInvested.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Gain/Loss</CardTitle>
            <Icons.TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalGainLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {totalGainLoss >= 0 ? '+' : ''}${totalGainLoss.toLocaleString()}
            </div>
            <p className={`text-xs ${totalGainLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {totalGainLoss >= 0 ? '+' : ''}{totalGainLossPercent.toFixed(2)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <Icons.PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assets.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Asset Form */}
      {(isAddingAsset || editingAsset) && (
        <Card>
          <CardHeader>
            <CardTitle>{editingAsset ? 'Edit Asset' : 'Add New Asset'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Asset Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Apple Inc."
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="symbol">Symbol</Label>
                  <Input
                    id="symbol"
                    value={formData.symbol}
                    onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
                    placeholder="e.g., AAPL"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.000001"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="0.00"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="avgBuyPrice">Average Buy Price</Label>
                  <Input
                    id="avgBuyPrice"
                    type="number"
                    step="0.01"
                    value={formData.avgBuyPrice}
                    onChange={(e) => setFormData({ ...formData, avgBuyPrice: e.target.value })}
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div className="flex space-x-2">
                <Button type="submit">
                  {editingAsset ? 'Update Asset' : 'Add Asset'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Assets Table */}
      <Card>
        <CardHeader>
          <CardTitle>Your Assets</CardTitle>
        </CardHeader>
        <CardContent>
          {assets.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Icons.portfolio className="mx-auto h-12 w-12 mb-4" />
              <p>No assets in your portfolio yet.</p>
              <p className="text-sm">Click "Add Asset" to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {assets.map((asset) => {
                const currentValue = asset.avgBuyPrice * asset.amount
                const investedValue = asset.avgBuyPrice * asset.amount
                const gainLoss = currentValue - investedValue
                const gainLossPercent = investedValue > 0 ? (gainLoss / investedValue) * 100 : 0

                return (
                  <div key={asset.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className={`h-3 w-3 rounded-full ${
                          asset.symbol.includes('BTC') || asset.symbol.includes('ETH') ? 'bg-purple-500' :
                          'bg-blue-500'
                        }`} />
                        <div>
                          <h3 className="font-semibold">{asset.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {asset.symbol} • {asset.amount} shares • Avg Buy: ${asset.avgBuyPrice}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-semibold">${currentValue.toLocaleString()}</div>
                      <div className={`text-sm ${gainLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {gainLoss >= 0 ? '+' : ''}${gainLoss.toLocaleString()} ({gainLoss >= 0 ? '+' : ''}{gainLossPercent.toFixed(2)}%)
                      </div>
                    </div>

                    <div className="flex space-x-2 ml-4">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(asset)}>
                        <Icons.Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(asset.id)}>
                        <Icons.Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

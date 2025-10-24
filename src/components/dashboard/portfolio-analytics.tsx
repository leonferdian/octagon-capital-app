'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Icons } from '@/components/icons'
import { cn } from '@/lib/utils'
import {
  calculateRiskMetrics,
  calculatePerformanceAttribution,
  RiskMetrics,
  PerformanceAttribution,
  MarketData,
  PortfolioSnapshot
} from '@/lib/portfolio-analytics'

interface PortfolioAnalyticsProps {
  portfolioSnapshot: PortfolioSnapshot
  marketData: MarketData[]
  portfolioReturns: number[]
  marketReturns: number[]
  className?: string
}

export function PortfolioAnalytics({
  portfolioSnapshot,
  marketData,
  portfolioReturns,
  marketReturns,
  className
}: PortfolioAnalyticsProps) {
  const riskMetrics = useMemo(() =>
    calculateRiskMetrics(portfolioReturns, marketReturns, portfolioSnapshot.totalValue.toString().split('').map(() => portfolioSnapshot.totalValue)),
    [portfolioReturns, marketReturns, portfolioSnapshot.totalValue]
  )

  const performanceAttribution = useMemo(() =>
    calculatePerformanceAttribution(portfolioSnapshot, marketData, portfolioReturns, marketReturns),
    [portfolioSnapshot, marketData, portfolioReturns, marketReturns]
  )

  const formatPercentage = (value: number) => {
    const formatted = (value * 100).toFixed(2)
    return `${value >= 0 ? '+' : ''}${formatted}%`
  }

  const formatNumber = (value: number) => {
    return value.toFixed(4)
  }

  const getRiskLevel = (value: number, thresholds: { low: number; medium: number }) => {
    if (value <= thresholds.low) return { level: 'low', color: 'text-green-600', bg: 'bg-green-100' }
    if (value <= thresholds.medium) return { level: 'medium', color: 'text-yellow-600', bg: 'bg-yellow-100' }
    return { level: 'high', color: 'text-red-600', bg: 'bg-red-100' }
  }

  const sharpeRiskLevel = getRiskLevel(riskMetrics.sharpeRatio, { low: 1, medium: 2 })
  const betaRiskLevel = getRiskLevel(Math.abs(riskMetrics.beta - 1), { low: 0.2, medium: 0.5 })
  const volatilityRiskLevel = getRiskLevel(riskMetrics.volatility, { low: 0.15, medium: 0.25 })

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Portfolio Analytics</h2>
          <p className="text-muted-foreground">
            Advanced risk metrics and performance attribution
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          Live Data
        </Badge>
      </div>

      <Tabs defaultValue="risk" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="risk">Risk Metrics</TabsTrigger>
          <TabsTrigger value="attribution">Performance Attribution</TabsTrigger>
          <TabsTrigger value="allocation">Asset Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="risk" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Sharpe Ratio */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sharpe Ratio</CardTitle>
                <Icons.target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatNumber(riskMetrics.sharpeRatio)}</div>
                <div className="flex items-center space-x-2">
                  <Badge className={cn("text-xs", sharpeRiskLevel.bg, sharpeRiskLevel.color)}>
                    {sharpeRiskLevel.level.toUpperCase()}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    Risk-adjusted return
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Beta */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Beta</CardTitle>
                <Icons.activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatNumber(riskMetrics.beta)}</div>
                <div className="flex items-center space-x-2">
                  <Badge className={cn("text-xs", betaRiskLevel.bg, betaRiskLevel.color)}>
                    {betaRiskLevel.level.toUpperCase()}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    Market sensitivity
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Alpha */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Alpha</CardTitle>
                <Icons.trendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatPercentage(riskMetrics.alpha)}</div>
                <p className="text-xs text-muted-foreground">
                  Excess return vs benchmark
                </p>
              </CardContent>
            </Card>

            {/* Volatility */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Volatility</CardTitle>
                <Icons.zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatPercentage(riskMetrics.volatility)}</div>
                <div className="flex items-center space-x-2">
                  <Badge className={cn("text-xs", volatilityRiskLevel.bg, volatilityRiskLevel.color)}>
                    {volatilityRiskLevel.level.toUpperCase()}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    Standard deviation
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Sortino Ratio */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sortino Ratio</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Risk-adjusted return focusing on downside volatility
                </p>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{formatNumber(riskMetrics.sortinoRatio)}</div>
                <Progress
                  value={Math.min(Math.abs(riskMetrics.sortinoRatio) * 25, 100)}
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  Higher values indicate better risk-adjusted returns
                </p>
              </CardContent>
            </Card>

            {/* Risk Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Risk Summary</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Comprehensive risk assessment
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Max Drawdown</span>
                  <span className="font-medium">{formatPercentage(riskMetrics.maxDrawdown)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">VaR 95%</span>
                  <span className="font-medium">{formatPercentage(riskMetrics.var95)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Expected Return</span>
                  <span className="font-medium">{formatPercentage(riskMetrics.expectedReturn)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attribution" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Performance Attribution Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Performance Attribution</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Return decomposition vs benchmark
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Return</span>
                  <span className="font-medium">{formatPercentage(performanceAttribution.totalReturn)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Benchmark Return</span>
                  <span className="font-medium">{formatPercentage(performanceAttribution.benchmarkReturn)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Active Return</span>
                  <span className="font-bold">{formatPercentage(performanceAttribution.activeReturn)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Attribution Effects */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Attribution Effects</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Sources of active return
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Allocation Effect</span>
                  <span className="font-medium">{formatPercentage(performanceAttribution.allocationEffect)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Selection Effect</span>
                  <span className="font-medium">{formatPercentage(performanceAttribution.selectionEffect)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Interaction Effect</span>
                  <span className="font-medium">{formatPercentage(performanceAttribution.interactionEffect)}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Asset Contributions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Asset Contributions</CardTitle>
              <p className="text-sm text-muted-foreground">
                Individual asset impact on portfolio performance
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {performanceAttribution.assetContributions.map((asset, index) => (
                  <div key={asset.symbol} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{asset.symbol}</span>
                        <span className="text-sm text-muted-foreground">
                          {formatPercentage(asset.weight * 100)} weight
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">{formatPercentage(asset.return)}</span>
                        <span className="text-sm font-medium">
                          {formatPercentage(asset.contribution)} contribution
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <Badge variant={asset.contribution >= 0 ? "default" : "destructive"}>
                        {asset.contribution >= 0 ? "+" : ""}{formatPercentage(asset.contribution)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="allocation" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Current vs Target Allocation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Asset Allocation Analysis</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Current weights vs target allocations
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {portfolioSnapshot.assets.map((asset) => {
                    const targetWeight = 0.1 // Default target - could be from user settings
                    const currentWeight = asset.value / portfolioSnapshot.totalValue
                    const difference = currentWeight - targetWeight

                    return (
                      <div key={asset.symbol} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{asset.symbol}</span>
                          <span className="text-sm text-muted-foreground">
                            {formatPercentage(currentWeight * 100)} / {formatPercentage(targetWeight * 100)}
                          </span>
                        </div>
                        <div className="relative">
                          <Progress value={currentWeight * 100} className="h-2" />
                          <div
                            className="absolute top-0 h-2 bg-blue-500 opacity-50"
                            style={{ width: `${targetWeight * 100}%` }}
                          />
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className={cn(
                            "font-medium",
                            difference >= 0 ? "text-green-600" : "text-red-600"
                          )}>
                            {difference >= 0 ? "+" : ""}{formatPercentage(difference * 100)}
                          </span>
                          <span className="text-muted-foreground">vs target</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Rebalancing Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Rebalancing Recommendations</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Suggested adjustments to reach target allocation
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {portfolioSnapshot.assets.map((asset) => {
                    const targetWeight = 0.1 // Default target
                    const currentWeight = asset.value / portfolioSnapshot.totalValue
                    const difference = currentWeight - targetWeight
                    const needsRebalancing = Math.abs(difference) > 0.05 // 5% threshold

                    if (!needsRebalancing) {
                      return (
                        <div key={asset.symbol} className="flex items-center justify-between p-2 rounded border border-green-200 bg-green-50">
                          <span className="text-sm">{asset.symbol}</span>
                          <Badge variant="outline" className="text-green-700">
                            Optimal
                          </Badge>
                        </div>
                      )
                    }

                    const action = difference > 0 ? 'Sell' : 'Buy'
                    const amount = Math.abs(difference * portfolioSnapshot.totalValue)
                    const shares = difference > 0
                      ? amount / asset.price
                      : amount / asset.price

                    return (
                      <div key={asset.symbol} className="flex items-center justify-between p-2 rounded border border-yellow-200 bg-yellow-50">
                        <div>
                          <div className="text-sm font-medium">{asset.symbol}</div>
                          <div className="text-xs text-muted-foreground">
                            {action} ${amount.toFixed(2)} ({shares.toFixed(4)} shares)
                          </div>
                        </div>
                        <Badge variant="outline" className="text-yellow-700">
                          Rebalance
                        </Badge>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Icons } from "@/components/icons"
import { cn } from "@/lib/utils"

interface RiskMetric {
  title: string
  value: string
  level: 'low' | 'medium' | 'high'
  description: string
  icon: keyof typeof Icons
}

interface DiversificationMetric {
  category: string
  percentage: number
  color: string
  assets: number
}

export function RiskAnalysis() {
  const riskMetrics: RiskMetric[] = [
    {
      title: "Portfolio Risk Level",
      value: "Medium",
      level: "medium",
      description: "Balanced risk-return profile",
      icon: "shield"
    },
    {
      title: "Concentration Risk",
      value: "Low",
      level: "low",
      description: "Well-diversified across assets",
      icon: "pieChart"
    },
    {
      title: "Volatility Risk",
      value: "Medium",
      level: "medium",
      description: "Moderate price fluctuations",
      icon: "zap"
    },
    {
      title: "Liquidity Risk",
      value: "Low",
      level: "low",
      description: "Most assets easily tradable",
      icon: "droplets"
    }
  ]

  const diversificationData: DiversificationMetric[] = [
    { category: "Large Cap Stocks", percentage: 35, color: "bg-blue-500", assets: 3 },
    { category: "Mid Cap Stocks", percentage: 25, color: "bg-emerald-500", assets: 2 },
    { category: "Cryptocurrency", percentage: 25, color: "bg-purple-500", assets: 3 },
    { category: "ETFs", percentage: 10, color: "bg-orange-500", assets: 1 },
    { category: "Cash Equivalents", percentage: 5, color: "bg-gray-400", assets: 1 }
  ]

  const getRiskColor = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low': return 'text-green-500 bg-green-50'
      case 'medium': return 'text-yellow-500 bg-yellow-50'
      case 'high': return 'text-red-500 bg-red-50'
    }
  }

  return (
    <Card className="col-span-3">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Risk Analysis & Diversification</CardTitle>
        <Icons.target className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Risk Metrics */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Risk Assessment</h4>
            {riskMetrics.map((metric, index) => {
              const Icon = Icons[metric.icon] || Icons.shield
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">{metric.title}</div>
                      <div className="text-xs text-muted-foreground">{metric.description}</div>
                    </div>
                  </div>
                  <div className={cn(
                    "rounded-full px-3 py-1 text-sm font-medium",
                    getRiskColor(metric.level)
                  )}>
                    {metric.value}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Diversification */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Asset Diversification</h4>
            <div className="space-y-3">
              {diversificationData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <div className={cn("h-3 w-3 rounded-full", item.color)} />
                      <span className="font-medium">{item.category}</span>
                    </div>
                    <div className="text-muted-foreground">
                      {item.percentage}% ({item.assets} assets)
                    </div>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={cn("h-full transition-all duration-500", item.color)}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Diversification Score */}
            <div className="mt-6 rounded-lg bg-muted p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Diversification Score</div>
                  <div className="text-xs text-muted-foreground">
                    Based on asset allocation and correlation analysis
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-500">8.5/10</div>
                  <div className="text-xs text-muted-foreground">Excellent</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

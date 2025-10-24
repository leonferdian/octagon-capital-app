"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Icons } from "@/components/icons"
import { cn } from "@/lib/utils"

type PortfolioMetric = {
  title: string
  value: string
  change: number
  icon: keyof typeof Icons
  description?: string
  trend?: 'up' | 'down' | 'neutral'
  risk?: 'low' | 'medium' | 'high'
}

export function PortfolioOverview() {
  const metrics: PortfolioMetric[] = [
    {
      title: "Total Portfolio Value",
      value: "$25,430.00",
      change: 12.5,
      icon: "dollarSign",
      description: "from last month",
      trend: "up"
    },
    {
      title: "Total Assets",
      value: "8",
      change: 2,
      icon: "portfolio",
      description: "3 cryptocurrencies, 5 stocks",
      trend: "up"
    },
    {
      title: "24h Change",
      value: "+$1,240.50",
      change: 5.1,
      icon: "trendingUp",
      description: "vs yesterday",
      trend: "up"
    },
    {
      title: "7-Day Performance",
      value: "+8.3%",
      change: 8.3,
      icon: "calendar",
      description: "weekly return",
      trend: "up"
    },
    {
      title: "Sharpe Ratio",
      value: "1.85",
      change: 0.2,
      icon: "activity",
      description: "risk-adjusted return",
      trend: "up",
      risk: "low"
    },
    {
      title: "Portfolio Beta",
      value: "1.12",
      change: -0.05,
      icon: "target",
      description: "vs market benchmark",
      trend: "down",
      risk: "medium"
    },
    {
      title: "Max Drawdown",
      value: "-8.4%",
      change: 1.2,
      icon: "trendingDown",
      description: "largest peak-to-trough decline",
      trend: "up",
      risk: "low"
    },
    {
      title: "Annualized Volatility",
      value: "22.3%",
      change: -2.1,
      icon: "zap",
      description: "standard deviation of returns",
      trend: "down",
      risk: "medium"
    }
  ]

  const formatChange = (change: number, trend?: 'up' | 'down' | 'neutral') => {
    const isPositive = change >= 0

    return (
      <div className={cn(
        "flex items-center text-xs",
        isPositive ? "text-green-500" : "text-red-500"
      )}>
        <span className="mr-1">
          {isPositive ? '+' : ''}{change}%
        </span>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => {
        const Icon = Icons[metric.icon] || Icons.dollarSign
        return (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.title}
              </CardTitle>
              <div className="flex items-center space-x-2">
                {metric.risk && (
                  <div className={cn(
                    "h-2 w-2 rounded-full",
                    metric.risk === 'low' ? "bg-green-500" :
                    metric.risk === 'medium' ? "bg-yellow-500" : "bg-red-500"
                  )} />
                )}
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {formatChange(metric.change, metric.trend)}
              </div>
              {metric.description && (
                <div className="text-xs text-muted-foreground mt-1">
                  {metric.description}
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

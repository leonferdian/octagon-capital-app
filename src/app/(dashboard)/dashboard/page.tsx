'use client'

import dynamic from 'next/dynamic'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useWebSocket } from "@/contexts/websocket-context"
import { Icons } from "@/components/icons"

// Lazy load heavy components for better performance
const PortfolioOverview = dynamic(() => import("@/components/dashboard/portfolio-overview").then(mod => ({ default: mod.PortfolioOverview })), {
  loading: () => <div className="animate-pulse bg-muted h-32 rounded-lg"></div>
})

const PortfolioPerformanceChart = dynamic(() => import("@/components/dashboard/portfolio-performance-chart").then(mod => ({ default: mod.PortfolioPerformanceChart })), {
  loading: () => <div className="animate-pulse bg-muted h-64 rounded-lg"></div>
})

const RiskAnalysis = dynamic(() => import("@/components/dashboard/risk-analysis").then(mod => ({ default: mod.RiskAnalysis })), {
  loading: () => <div className="animate-pulse bg-muted h-64 rounded-lg"></div>
})

const AssetAllocation = dynamic(() => import("@/components/dashboard/asset-allocation").then(mod => ({ default: mod.AssetAllocation })), {
  loading: () => <div className="animate-pulse bg-muted h-64 rounded-lg"></div>
})

const RecentTransactions = dynamic(() => import("@/components/dashboard/recent-transactions").then(mod => ({ default: mod.RecentTransactions })), {
  loading: () => <div className="animate-pulse bg-muted h-48 rounded-lg"></div>
})

const PriceTicker = dynamic(() => import("@/components/market/price-ticker").then(mod => ({ default: mod.PriceTicker })), {
  loading: () => <div className="animate-pulse bg-muted h-12 rounded-lg"></div>
})

export default function DashboardPage() {
  const { isConnected } = useWebSocket()
  const symbols = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT', 'AVAX', 'MATIC', 'LINK']

  return (
    <div className="flex flex-col">
      {/* Real-time price ticker */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container py-2">
          <PriceTicker symbols={symbols} />
        </div>
      </div>

      <div className="flex-1 space-y-4 p-4 sm:p-6 md:p-8 pt-6">
        <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Welcome back!</h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isConnected 
                ? 'Real-time market data is active' 
                : 'Connecting to market data...'}
            </p>
          </div>
          <div className="flex items-center space-x-2 mt-2 sm:mt-0">
            <button className="inline-flex items-center justify-center rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              <Icons.plus className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Add Transaction</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>
        
        {/* Portfolio Overview */}
        <PortfolioOverview />

        <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
          {/* Portfolio Performance Chart */}
          <PortfolioPerformanceChart />

          {/* Risk Analysis */}
          <RiskAnalysis />
        </div>

        <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
          {/* Asset Allocation */}
          <div className="lg:col-span-4">
            <AssetAllocation />
          </div>

          {/* Market Overview Card */}
          <Card className="lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Market Overview
              </CardTitle>
              <Icons.barChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Icons.barChart className="mx-auto h-8 w-8 mb-2" />
                  <p className="text-sm">Market data coming soon</p>
                  <p className="text-xs">Real-time price charts and market trends</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <RecentTransactions />
      </div>
    </div>
  )
}

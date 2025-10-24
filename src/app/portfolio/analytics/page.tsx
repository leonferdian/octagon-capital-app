import { Metadata } from "next"
import { PortfolioAnalytics } from "@/components/dashboard/portfolio-analytics"
import { PortfolioOverview } from "@/components/dashboard/portfolio-overview"
import { AssetAllocation } from "@/components/dashboard/asset-allocation"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Icons } from "@/components/icons"

export const metadata: Metadata = {
  title: "Portfolio Analytics - Octagon Capital",
  description: "Advanced portfolio analytics with risk metrics, performance attribution, and optimization insights",
}

export default function PortfolioAnalyticsPage() {
  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolio Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive risk analysis, performance attribution, and optimization insights
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Icons.analytics className="h-6 w-6" />
          <span className="text-sm text-muted-foreground">Live Data</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Portfolio Value</CardTitle>
            <Icons.dollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$25,000.00</div>
            <p className="text-xs text-muted-foreground">
              +12.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
            <Icons.shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Medium</div>
            <p className="text-xs text-muted-foreground">
              Balanced risk profile
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sharpe Ratio</CardTitle>
            <Icons.target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.85</div>
            <p className="text-xs text-muted-foreground">
              Above average risk-adjusted return
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Return</CardTitle>
            <Icons.trendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+3.2%</div>
            <p className="text-xs text-muted-foreground">
              vs benchmark performance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Dashboard */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PortfolioOverview />
            </div>
            <AssetAllocation />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <RecentTransactions />
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Portfolio Health Score</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Overall portfolio performance and risk assessment
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Diversification</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Risk Management</span>
                    <span className="font-medium">72%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Performance</span>
                    <span className="font-medium">91%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '91%' }}></div>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">Overall Score</span>
                    <span className="text-2xl font-bold text-green-600">83%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="risk" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Advanced Risk Analytics</CardTitle>
              <p className="text-sm text-muted-foreground">
                Comprehensive risk metrics and analysis for your portfolio
              </p>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Icons.analytics className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Advanced Risk Analytics</h3>
                <p className="text-muted-foreground mb-4">
                  Detailed risk metrics including Sharpe ratio, beta, alpha, and performance attribution
                </p>
                <p className="text-sm text-muted-foreground">
                  This component will display comprehensive risk analysis with interactive charts and detailed breakdowns.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance Attribution</CardTitle>
              <p className="text-sm text-muted-foreground">
                Understand what drives your portfolio's performance
              </p>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Icons.trendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Performance Attribution</h3>
                <p className="text-muted-foreground mb-4">
                  Brinson-Fachler attribution analysis showing allocation, selection, and interaction effects
                </p>
                <p className="text-sm text-muted-foreground">
                  This component will show detailed performance attribution with sector and asset-level breakdowns.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Portfolio Optimization</CardTitle>
              <p className="text-sm text-muted-foreground">
                AI-powered recommendations for portfolio improvement
              </p>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Icons.target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Portfolio Optimization</h3>
                <p className="text-muted-foreground mb-4">
                  Machine learning-powered optimization suggestions based on risk preferences and market conditions
                </p>
                <p className="text-sm text-muted-foreground">
                  This component will provide personalized optimization recommendations using advanced algorithms.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

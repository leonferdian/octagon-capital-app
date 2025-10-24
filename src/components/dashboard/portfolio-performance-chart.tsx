"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface PerformanceData {
  date: string
  portfolio: number
  benchmark: number
  crypto: number
}

export function PortfolioPerformanceChart() {
  const performanceData: PerformanceData[] = [
    { date: 'Jan', portfolio: 10000, benchmark: 10000, crypto: 10000 },
    { date: 'Feb', portfolio: 10800, benchmark: 10200, crypto: 11200 },
    { date: 'Mar', portfolio: 11200, benchmark: 10500, crypto: 12500 },
    { date: 'Apr', portfolio: 11500, benchmark: 10800, crypto: 11800 },
    { date: 'May', portfolio: 12200, benchmark: 11000, crypto: 13500 },
    { date: 'Jun', portfolio: 12800, benchmark: 11200, crypto: 14200 },
    { date: 'Jul', portfolio: 13500, benchmark: 11500, crypto: 13800 },
    { date: 'Aug', portfolio: 14200, benchmark: 11800, crypto: 15200 },
    { date: 'Sep', portfolio: 13800, benchmark: 12100, crypto: 14500 },
    { date: 'Oct', portfolio: 15200, benchmark: 12400, crypto: 16800 },
    { date: 'Nov', portfolio: 15800, benchmark: 12700, crypto: 17500 },
    { date: 'Dec', portfolio: 16500, benchmark: 13000, crypto: 18200 },
  ]

  const maxValue = Math.max(...performanceData.map(d => Math.max(d.portfolio, d.benchmark, d.crypto)))

  return (
    <Card className="col-span-4">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Portfolio Performance</CardTitle>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className="h-2 w-2 rounded-full bg-blue-500"></div>
            <span className="text-xs text-muted-foreground">Portfolio</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="h-2 w-2 rounded-full bg-gray-400"></div>
            <span className="text-xs text-muted-foreground">Benchmark</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            <span className="text-xs text-muted-foreground">Crypto Index</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <svg viewBox="0 0 400 200" className="h-full w-full">
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map(y => (
              <line
                key={y}
                x1="0"
                y1={200 - (y * 200 / 100)}
                x2="400"
                y2={200 - (y * 200 / 100)}
                stroke="#e5e7eb"
                strokeWidth="1"
                strokeDasharray="2,2"
              />
            ))}

            {/* Y-axis labels */}
            {[0, 25, 50, 75, 100].map(y => (
              <text
                key={y}
                x="10"
                y={200 - (y * 200 / 100) + 4}
                className="text-xs fill-muted-foreground"
              >
                ${(maxValue * y / 100 / 1000).toFixed(0)}k
              </text>
            ))}

            {/* X-axis labels */}
            {performanceData.map((data, index) => (
              <text
                key={data.date}
                x={30 + (index * (370 / (performanceData.length - 1)))}
                y="215"
                className="text-xs fill-muted-foreground"
                textAnchor="middle"
              >
                {data.date}
              </text>
            ))}

            {/* Portfolio line */}
            <polyline
              points={performanceData.map((data, index) =>
                `${30 + (index * (370 / (performanceData.length - 1)))},${200 - (data.portfolio / maxValue * 200)}`
              ).join(' ')}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Benchmark line */}
            <polyline
              points={performanceData.map((data, index) =>
                `${30 + (index * (370 / (performanceData.length - 1)))},${200 - (data.benchmark / maxValue * 200)}`
              ).join(' ')}
              fill="none"
              stroke="#6b7280"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4,4"
            />

            {/* Crypto line */}
            <polyline
              points={performanceData.map((data, index) =>
                `${30 + (index * (370 / (performanceData.length - 1)))},${200 - (data.crypto / maxValue * 200)}`
              ).join(' ')}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {performanceData.map((data, index) => (
              <circle
                key={`portfolio-${index}`}
                cx={30 + (index * (370 / (performanceData.length - 1)))}
                cy={200 - (data.portfolio / maxValue * 200)}
                r="3"
                fill="#3b82f6"
                className="cursor-pointer hover:r-4 transition-all"
              />
            ))}
          </svg>
        </div>

        {/* Summary stats */}
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-500">
              +{(performanceData[performanceData.length - 1].portfolio / performanceData[0].portfolio - 1) * 100}.0%
            </div>
            <div className="text-xs text-muted-foreground">Portfolio Return</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-500">
              +{(performanceData[performanceData.length - 1].benchmark / performanceData[0].benchmark - 1) * 100}.0%
            </div>
            <div className="text-xs text-muted-foreground">Benchmark Return</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-500">
              +{(performanceData[performanceData.length - 1].crypto / performanceData[0].crypto - 1) * 100}.0%
            </div>
            <div className="text-xs text-muted-foreground">Crypto Index Return</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

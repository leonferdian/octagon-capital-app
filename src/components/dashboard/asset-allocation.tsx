"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Icons } from "@/components/icons"
import { cn } from "@/lib/utils"

type AssetAllocation = {
  name: string
  value: number
  color: string
  change: number
}

export function AssetAllocation() {
  const allocations: AssetAllocation[] = [
    { name: 'Cryptocurrency', value: 65, color: 'bg-blue-500', change: 12.3 },
    { name: 'Stocks', value: 25, color: 'bg-emerald-500', change: 4.2 },
    { name: 'ETFs', value: 7, color: 'bg-purple-500', change: -1.8 },
    { name: 'Cash', value: 3, color: 'bg-gray-300', change: 0.5 },
  ]

  const total = allocations.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Asset Allocation</CardTitle>
        <Icons.pieChart className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="flex h-40">
          <div className="relative h-full w-40">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold">${total.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Total Value</p>
              </div>
            </div>
            <svg viewBox="0 0 100 100" className="h-full w-full">
              {allocations.reduce((acc, asset, index) => {
                const start = acc.currentAngle
                const angle = (asset.value / total) * 360
                const end = start + angle
                const largeArcFlag = angle > 180 ? 1 : 0
                
                const x1 = 50 + 50 * Math.cos((start * Math.PI) / 180)
                const y1 = 50 + 50 * Math.sin((start * Math.PI) / 180)
                const x2 = 50 + 50 * Math.cos((end * Math.PI) / 180)
                const y2 = 50 + 50 * Math.sin((end * Math.PI) / 180)

                const path = `M 50 50 L ${x1} ${y1} A 50 50 0 ${largeArcFlag} 1 ${x2} ${y2} Z`
                
                acc.elements.push(
                  <path
                    key={index}
                    d={path}
                    fill={asset.color}
                    stroke="white"
                    strokeWidth="1"
                  />
                )
                
                acc.currentAngle = end
                return acc
              }, { currentAngle: 0, elements: [] as JSX.Element[] }).elements}
            </svg>
          </div>
          
          <div className="ml-8 flex-1">
            <div className="space-y-4">
              {allocations.map((asset, index) => (
                <div key={index} className="flex items-center">
                  <div className={cn("h-3 w-3 rounded-full", asset.color)} />
                  <div className="ml-2 flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{asset.name}</span>
                      <span>{asset.value}%</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                      <div 
                        className={cn("h-full", asset.color)}
                        style={{ width: `${asset.value}%` }}
                      />
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {asset.change >= 0 ? '↑' : '↓'} {Math.abs(asset.change)}% this month
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

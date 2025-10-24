'use client'

import { useEffect, memo, useMemo, useCallback } from 'react'
import { usePriceData } from '@/lib/hooks/use-price-data'
import { useWebSocket } from '@/contexts/websocket-context'
import { Icons } from '@/components/icons'
import { cn } from '@/lib/utils'

interface PriceTickerProps {
  symbols: string[]
  className?: string
}

interface TickerData {
  symbol: string
  price: number
  change: number
  changePercent: number
  timestamp: string
}

const PriceTickerComponent = memo(({ symbols, className }: PriceTickerProps) => {
  const { data: prices, isLoading, mutate } = usePriceData(symbols)
  const { isConnected, subscribe, unsubscribe } = useWebSocket()

  // Memoize the symbols dependency for useEffect
  const symbolsString = useMemo(() => symbols.join(','), [symbols])

  // Memoize the price update handler
  const handlePriceUpdate = useCallback((data: TickerData) => {
    // Update the SWR cache with new data
    mutate((currentData: Record<string, TickerData> | undefined) => {
      if (!currentData) return { [data.symbol]: data }

      return {
        ...currentData,
        [data.symbol]: data
      }
    }, false) // Don't revalidate
  }, [mutate])

  useEffect(() => {
    if (isConnected) {
      // Subscribe to each symbol for real-time updates
      symbols.forEach(symbol => {
        subscribe(`price:${symbol}`, handlePriceUpdate)
      })

      return () => {
        symbols.forEach(symbol => {
          unsubscribe(`price:${symbol}`, handlePriceUpdate)
        })
      }
    }
  }, [isConnected, subscribe, unsubscribe, symbolsString, handlePriceUpdate, symbols])

  // Memoize the price display elements
  const priceElements = useMemo(() => {
    return symbols.slice(0, 4).map(symbol => { // Show only first 4 symbols on mobile
      const data = prices[symbol]
      const isPositive = data?.changePercent >= 0
      const Icon = isPositive ? Icons.arrowUp : Icons.arrowDown
      const formattedPrice = data?.price?.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }) || '--.--'

      return (
        <div key={symbol} className="flex items-center space-x-1 sm:space-x-2 min-w-0">
          <span className="font-medium text-sm sm:text-base">{symbol}</span>
          <span className="text-sm sm:text-base">${formattedPrice}</span>
          {data ? (
            <span className={cn(
              "inline-flex items-center text-xs",
              isPositive ? "text-green-500" : "text-red-500"
            )}>
              <Icon className="h-3 w-3 mr-0.5" />
              <span className="hidden sm:inline">{Math.abs(data.changePercent).toFixed(2)}%</span>
            </span>
          ) : (
            <Icons.loader className="h-3 w-3 animate-spin" />
          )}
        </div>
      )
    })
  }, [prices, symbols])

  // Show "..." indicator for more symbols on mobile
  const moreSymbolsIndicator = useMemo(() => {
    if (symbols.length > 4) {
      return (
        <div className="flex items-center text-muted-foreground text-sm">
          ...
        </div>
      )
    }
    return null
  }, [symbols.length])

  if (isLoading) {
    return (
      <div className={cn("flex items-center justify-center p-4 text-muted-foreground", className)}>
        <Icons.loader className="mr-2 h-4 w-4 animate-spin" />
        Loading market data...
      </div>
    )
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="flex space-x-4 sm:space-x-8 animate-marquee whitespace-nowrap">
        {priceElements}
        {moreSymbolsIndicator}
      </div>
    </div>
  )
})

PriceTickerComponent.displayName = 'PriceTicker'

export const PriceTicker = PriceTickerComponent

import useSWR from 'swr'

interface TickerData {
  symbol: string
  price: number
  change: number
  changePercent: number
  timestamp: string
}

interface UsePriceDataReturn {
  data: Record<string, TickerData> | undefined
  error: Error | undefined
  isLoading: boolean
  mutate: () => void
}

export function usePriceData(symbols: string[]): UsePriceDataReturn {
  const fetcher = (url: string) => fetch(url).then(res => res.json())

  const { data, error, isLoading, mutate } = useSWR(
    `/api/market/prices?symbols=${symbols.join(',')}`,
    fetcher,
    {
      refreshInterval: 30000, // Refresh every 30 seconds
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      dedupingInterval: 5000, // Dedupe requests within 5 seconds
    }
  )

  return {
    data,
    error,
    isLoading,
    mutate
  }
}

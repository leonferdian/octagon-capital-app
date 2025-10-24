"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Icons } from "@/components/icons"
import { cn } from "@/lib/utils"

type TransactionType = 'buy' | 'sell' | 'transfer' | 'receive'

interface Transaction {
  id: string
  type: TransactionType
  asset: string
  amount: number
  value: number
  timestamp: string
  status: 'completed' | 'pending' | 'failed'
}

export function RecentTransactions() {
  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'buy',
      asset: 'Bitcoin',
      amount: 0.25,
      value: 10250.50,
      timestamp: '2025-10-18T14:32:00Z',
      status: 'completed'
    },
    {
      id: '2',
      type: 'sell',
      asset: 'Ethereum',
      amount: 1.5,
      value: 3250.75,
      timestamp: '2025-10-17T09:15:00Z',
      status: 'completed'
    },
    {
      id: '3',
      type: 'receive',
      asset: 'USDC',
      amount: 5000,
      value: 5000,
      timestamp: '2025-10-16T16:45:00Z',
      status: 'completed'
    },
    {
      id: '4',
      type: 'transfer',
      asset: 'Solana',
      amount: 25,
      value: 1250.00,
      timestamp: '2025-10-15T11:20:00Z',
      status: 'pending'
    },
  ]

  const getTransactionIcon = (type: TransactionType) => {
    switch (type) {
      case 'buy':
        return <Icons.arrowDownCircle className="h-4 w-4 text-green-500" />
      case 'sell':
        return <Icons.arrowUpCircle className="h-4 w-4 text-red-500" />
      case 'receive':
        return <Icons.download className="h-4 w-4 text-blue-500" />
      case 'transfer':
        return <Icons.send className="h-4 w-4 text-amber-500" />
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  return (
    <Card className="col-span-3">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium">Recent Transactions</CardTitle>
        <button className="text-xs text-blue-500 hover:underline">View All</button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center">
              <div className="mr-3">
                {getTransactionIcon(tx.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-medium">
                    {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)} {tx.asset}
                  </span>
                  <span className={cn(
                    "font-mono text-sm",
                    tx.type === 'sell' || tx.type === 'transfer' 
                      ? 'text-red-500' 
                      : 'text-green-500'
                  )}>
                    {tx.type === 'sell' || tx.type === 'transfer' ? '-' : '+'}
                    {formatCurrency(tx.value)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>
                    {tx.amount} {tx.asset.split(' ')[0]}
                  </span>
                  <div className="flex items-center">
                    <span className={cn(
                      "mr-2 h-2 w-2 rounded-full",
                      tx.status === 'completed' ? 'bg-green-500' : 
                      tx.status === 'pending' ? 'bg-amber-500' : 'bg-red-500'
                    )} />
                    <span className="capitalize">
                      {tx.status}
                    </span>
                    <span className="mx-1">•</span>
                    <span>{formatDate(tx.timestamp)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

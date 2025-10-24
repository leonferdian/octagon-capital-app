export interface RiskMetrics {
  sharpeRatio: number
  sortinoRatio: number
  beta: number
  alpha: number
  volatility: number
  maxDrawdown: number
  var95: number // Value at Risk 95%
  expectedReturn: number
}

export interface PerformanceAttribution {
  assetContributions: AssetContribution[]
  sectorContributions: SectorContribution[]
  totalReturn: number
  benchmarkReturn: number
  activeReturn: number
  allocationEffect: number
  selectionEffect: number
  interactionEffect: number
}

export interface AssetContribution {
  symbol: string
  name: string
  weight: number
  return: number
  contribution: number
  benchmarkWeight: number
  benchmarkReturn: number
}

export interface SectorContribution {
  sector: string
  weight: number
  return: number
  contribution: number
  benchmarkWeight: number
  benchmarkReturn: number
}

export interface MarketData {
  symbol: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  sector: string
  beta: number
}

export interface PortfolioSnapshot {
  date: Date
  totalValue: number
  assets: {
    symbol: string
    quantity: number
    price: number
    value: number
    weight: number
  }[]
  returns: number[]
}

/**
 * Calculate Sharpe Ratio
 * Sharpe Ratio = (Portfolio Return - Risk-Free Rate) / Portfolio Volatility
 */
export function calculateSharpeRatio(
  portfolioReturns: number[],
  riskFreeRate: number = 0.02 // 2% annual risk-free rate
): number {
  if (portfolioReturns.length === 0) return 0

  const avgReturn = portfolioReturns.reduce((sum, ret) => sum + ret, 0) / portfolioReturns.length
  const variance = portfolioReturns.reduce((sum, ret) => sum + Math.pow(ret - avgReturn, 2), 0) / portfolioReturns.length
  const volatility = Math.sqrt(variance)

  return (avgReturn - riskFreeRate) / volatility
}

/**
 * Calculate Sortino Ratio
 * Sortino Ratio = (Portfolio Return - Risk-Free Rate) / Downside Volatility
 */
export function calculateSortinoRatio(
  portfolioReturns: number[],
  riskFreeRate: number = 0.02
): number {
  if (portfolioReturns.length === 0) return 0

  const avgReturn = portfolioReturns.reduce((sum, ret) => sum + ret, 0) / portfolioReturns.length
  const downsideReturns = portfolioReturns.filter(ret => ret < 0)
  const downsideVariance = downsideReturns.length > 0
    ? downsideReturns.reduce((sum, ret) => sum + Math.pow(ret, 2), 0) / downsideReturns.length
    : 0
  const downsideVolatility = Math.sqrt(downsideVariance)

  return downsideVolatility > 0 ? (avgReturn - riskFreeRate) / downsideVolatility : 0
}

/**
 * Calculate Beta
 * Beta = Covariance(Portfolio, Market) / Variance(Market)
 */
export function calculateBeta(
  portfolioReturns: number[],
  marketReturns: number[]
): number {
  if (portfolioReturns.length !== marketReturns.length || portfolioReturns.length === 0) return 1

  const portfolioAvg = portfolioReturns.reduce((sum, ret) => sum + ret, 0) / portfolioReturns.length
  const marketAvg = marketReturns.reduce((sum, ret) => sum + ret, 0) / marketReturns.length

  let covariance = 0
  let marketVariance = 0

  for (let i = 0; i < portfolioReturns.length; i++) {
    covariance += (portfolioReturns[i] - portfolioAvg) * (marketReturns[i] - marketAvg)
    marketVariance += Math.pow(marketReturns[i] - marketAvg, 2)
  }

  return marketVariance > 0 ? covariance / marketVariance : 1
}

/**
 * Calculate Alpha (Jensen's Alpha)
 * Alpha = Portfolio Return - (Risk-Free Rate + Beta × (Market Return - Risk-Free Rate))
 */
export function calculateAlpha(
  portfolioReturns: number[],
  marketReturns: number[],
  riskFreeRate: number = 0.02,
  beta: number = 1
): number {
  if (portfolioReturns.length === 0 || marketReturns.length === 0) return 0

  const portfolioAvgReturn = portfolioReturns.reduce((sum, ret) => sum + ret, 0) / portfolioReturns.length
  const marketAvgReturn = marketReturns.reduce((sum, ret) => sum + ret, 0) / marketReturns.length

  const expectedReturn = riskFreeRate + beta * (marketAvgReturn - riskFreeRate)
  return portfolioAvgReturn - expectedReturn
}

/**
 * Calculate Portfolio Volatility (Standard Deviation)
 */
export function calculateVolatility(returns: number[]): number {
  if (returns.length === 0) return 0

  const avgReturn = returns.reduce((sum, ret) => sum + ret, 0) / returns.length
  const variance = returns.reduce((sum, ret) => sum + Math.pow(ret - avgReturn, 2), 0) / returns.length

  return Math.sqrt(variance)
}

/**
 * Calculate Maximum Drawdown
 */
export function calculateMaxDrawdown(portfolioValues: number[]): number {
  if (portfolioValues.length === 0) return 0

  let maxDrawdown = 0
  let peak = portfolioValues[0]

  for (let i = 1; i < portfolioValues.length; i++) {
    if (portfolioValues[i] > peak) {
      peak = portfolioValues[i]
    } else {
      const drawdown = (peak - portfolioValues[i]) / peak
      maxDrawdown = Math.max(maxDrawdown, drawdown)
    }
  }

  return maxDrawdown
}

/**
 * Calculate Value at Risk (VaR) 95%
 * Using historical simulation method
 */
export function calculateVaR95(portfolioReturns: number[]): number {
  if (portfolioReturns.length === 0) return 0

  const sortedReturns = [...portfolioReturns].sort((a, b) => a - b)
  const index = Math.floor(sortedReturns.length * 0.05) // 5th percentile

  return sortedReturns[index] || 0
}

/**
 * Calculate Performance Attribution
 * Brinson-Fachler attribution model
 */
export function calculatePerformanceAttribution(
  portfolioSnapshot: PortfolioSnapshot,
  benchmarkData: MarketData[],
  portfolioReturns: number[],
  benchmarkReturns: number[]
): PerformanceAttribution {
  const totalValue = portfolioSnapshot.totalValue
  const totalBenchmarkReturn = benchmarkReturns.reduce((sum, ret) => sum + ret, 0) / benchmarkReturns.length

  // Calculate asset contributions
  const assetContributions: AssetContribution[] = portfolioSnapshot.assets.map(asset => {
    const benchmarkAsset = benchmarkData.find(b => b.symbol === asset.symbol)
    const benchmarkWeight = benchmarkAsset ? benchmarkAsset.marketCap / benchmarkData.reduce((sum, b) => sum + b.marketCap, 0) : 0
    const benchmarkReturn = benchmarkAsset ? benchmarkAsset.changePercent / 100 : 0

    const weight = asset.value / totalValue
    const return_ = asset.returns.reduce((sum, ret) => sum + ret, 0) / asset.returns.length

    return {
      symbol: asset.symbol,
      name: asset.symbol, // Could be enhanced with asset names
      weight,
      return: return_,
      contribution: weight * return_,
      benchmarkWeight,
      benchmarkReturn
    }
  })

  // Calculate allocation and selection effects
  let allocationEffect = 0
  let selectionEffect = 0

  assetContributions.forEach(asset => {
    allocationEffect += (asset.weight - asset.benchmarkWeight) * asset.benchmarkReturn
    selectionEffect += asset.benchmarkWeight * (asset.return - asset.benchmarkReturn)
  })

  const interactionEffect = assetContributions.reduce((sum, asset) =>
    sum + (asset.weight - asset.benchmarkWeight) * (asset.return - asset.benchmarkReturn), 0
  )

  const totalReturn = portfolioReturns.reduce((sum, ret) => sum + ret, 0) / portfolioReturns.length
  const activeReturn = totalReturn - totalBenchmarkReturn

  return {
    assetContributions,
    sectorContributions: [], // TODO: Implement sector attribution
    totalReturn,
    benchmarkReturn: totalBenchmarkReturn,
    activeReturn,
    allocationEffect,
    selectionEffect,
    interactionEffect
  }
}

/**
 * Calculate comprehensive risk metrics for a portfolio
 */
export function calculateRiskMetrics(
  portfolioReturns: number[],
  marketReturns: number[],
  portfolioValues: number[]
): RiskMetrics {
  const sharpeRatio = calculateSharpeRatio(portfolioReturns)
  const sortinoRatio = calculateSortinoRatio(portfolioReturns)
  const beta = calculateBeta(portfolioReturns, marketReturns)
  const alpha = calculateAlpha(portfolioReturns, marketReturns, 0.02, beta)
  const volatility = calculateVolatility(portfolioReturns)
  const maxDrawdown = calculateMaxDrawdown(portfolioValues)
  const var95 = calculateVaR95(portfolioReturns)
  const expectedReturn = portfolioReturns.reduce((sum, ret) => sum + ret, 0) / portfolioReturns.length

  return {
    sharpeRatio,
    sortinoRatio,
    beta,
    alpha,
    volatility,
    maxDrawdown,
    var95,
    expectedReturn
  }
}

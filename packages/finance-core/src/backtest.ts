import type {
  BacktestJob,
  BacktestMetrics,
  BacktestReport,
  BacktestTrade,
  EvidenceStrength,
  PricePoint,
  StrategySignal
} from "@goalwealth/domain";

export function runRuleBacktest(input: {
  strategyName: string;
  initialCapital: number;
  priceSeries: PricePoint[];
  signals: Record<string, StrategySignal>;
  assumptions: string[];
} | BacktestJob): BacktestReport {
  const prices = [...input.priceSeries].sort((left, right) => left.date.localeCompare(right.date));
  let cash = input.initialCapital;
  let units = 0;
  const trades: BacktestTrade[] = [];
  const equityCurve: number[] = [];
  const closedTradeReturns: number[] = [];
  let entryCost = 0;

  for (const point of prices) {
    const signal = input.signals[point.date] ?? "hold";

    if (signal === "buy" && cash > 0) {
      units = cash / point.close;
      entryCost = cash;
      cash = 0;
      trades.push({
        date: point.date,
        action: "buy",
        price: point.close,
        units,
        cashAfterTrade: cash
      });
    }

    if (signal === "sell" && units > 0) {
      cash = units * point.close;
      closedTradeReturns.push((cash - entryCost) / entryCost);
      trades.push({
        date: point.date,
        action: "sell",
        price: point.close,
        units,
        cashAfterTrade: cash
      });
      units = 0;
      entryCost = 0;
    }

    equityCurve.push(cash + units * point.close);
  }

  const endingCapital = equityCurve[equityCurve.length - 1] ?? input.initialCapital;
  const metrics = calculateMetrics(input.initialCapital, endingCapital, equityCurve, trades, closedTradeReturns);

  return {
    strategyName: input.strategyName,
    horizonYears: Math.max(prices.length / 252, 0),
    dataPoints: prices.length,
    startingCapital: input.initialCapital,
    endingCapital,
    assumptions: input.assumptions,
    metrics,
    trades,
    evidenceStrength: estimateEvidenceStrength(metrics)
  };
}

function calculateMetrics(
  startingCapital: number,
  endingCapital: number,
  equityCurve: number[],
  trades: BacktestTrade[],
  closedTradeReturns: number[]
): BacktestMetrics {
  const returns = equityCurve
    .slice(1)
    .map((value, index) => (value - equityCurve[index]) / (equityCurve[index] === 0 ? 1 : equityCurve[index]));
  const averageReturn = mean(returns);
  const volatility = standardDeviation(returns) * Math.sqrt(252);
  const years = Math.max(equityCurve.length / 252, 1 / 252);
  const cagr = Math.pow(endingCapital / startingCapital, 1 / years) - 1;
  const sharpe = volatility === 0 ? 0 : (averageReturn * 252) / volatility;
  const maxDrawdown = computeMaxDrawdown(equityCurve);
  const profitableTrades = closedTradeReturns.filter((value) => value > 0).length;
  const turnover = trades.length / years;

  return {
    cagr,
    annualizedVolatility: volatility,
    maxDrawdown,
    sharpe,
    winRate: closedTradeReturns.length === 0 ? 0 : profitableTrades / closedTradeReturns.length,
    turnover
  };
}

function computeMaxDrawdown(equityCurve: number[]): number {
  let peak = equityCurve[0] ?? 0;
  let maxDrawdown = 0;

  for (const value of equityCurve) {
    peak = Math.max(peak, value);

    if (peak > 0) {
      maxDrawdown = Math.max(maxDrawdown, (peak - value) / peak);
    }
  }

  return maxDrawdown;
}

function estimateEvidenceStrength(metrics: BacktestMetrics): EvidenceStrength {
  if (metrics.cagr > 0.12 && metrics.sharpe > 1 && metrics.maxDrawdown < 0.15) {
    return "strong";
  }

  if (metrics.cagr > 0 && metrics.sharpe > 0.5 && metrics.maxDrawdown < 0.25) {
    return "moderate";
  }

  return "weak";
}

function mean(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function standardDeviation(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }

  const avg = mean(values);
  const variance = mean(values.map((value) => Math.pow(value - avg, 2)));

  return Math.sqrt(variance);
}

export type CurrencyCode = "VND" | "USD";
export type RiskBand = "conservative" | "balanced" | "growth" | "aggressive";
export type GoalPriority = "critical" | "high" | "medium" | "low";
export type GoalStatus = "planned" | "on_track" | "underfunded" | "blocked" | "achieved";
export type GoalKind =
  | "emergency_fund"
  | "purchase"
  | "education"
  | "retirement"
  | "travel"
  | "other";
export type LiquidityNeed = "high" | "medium" | "low";
export type RecommendationKind = "deposit" | "fund" | "etf" | "insurance" | "stock_watch" | "rebalance";
export type AssetClass = "cash" | "bond" | "equity" | "fund" | "insurance" | "other";
export type StrategySignal = "buy" | "sell" | "hold";
export type EvidenceStrength = "weak" | "moderate" | "strong";
export type AgentIntent =
  | "goal_planning"
  | "backtest_request"
  | "watchlist_help"
  | "explanation"
  | "general_support";

export interface UserConsent {
  termsAcceptedAt: string;
  dataProcessingAcceptedAt: string;
  coachingOptIn: boolean;
}

export interface UserProfile {
  id: string;
  locale: string;
  baseCurrency: CurrencyCode;
  consent: UserConsent;
}

export interface FinancialSnapshot {
  userId: string;
  monthlyIncome: number;
  fixedExpenses: number;
  variableExpenses: number;
  totalAssets: number;
  totalLiabilities: number;
  emergencyFundMonths: number;
}

export interface Goal {
  id: string;
  name: string;
  kind: GoalKind;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  priority: GoalPriority;
  riskBand: RiskBand;
  minimumMonthlyContribution?: number;
  liquidityNeed: LiquidityNeed;
}

export interface GoalFundingPlan {
  goalId: string;
  recommendedMonthlyContribution: number;
  requiredMonthlyContribution: number;
  projectedCompletionMonths: number | null;
  status: GoalStatus;
  reason: string;
}

export interface PortfolioPosition {
  id: string;
  symbol: string;
  assetClass: AssetClass;
  marketValue: number;
  weight: number;
}

export interface Portfolio {
  id: string;
  userId: string;
  goalId?: string;
  positions: PortfolioPosition[];
}

export interface WatchlistRule {
  id: string;
  symbol: string;
  triggerType: "price" | "indicator" | "event";
  threshold: string;
}

export interface Recommendation {
  id: string;
  kind: RecommendationKind;
  title: string;
  goalId: string;
  riskBand: RiskBand;
  liquidityNeed: LiquidityNeed;
  rationale: string[];
  assumptions: string[];
  alternatives: string[];
  evidenceRefs: string[];
}

export interface SuitabilityDecision {
  allowed: boolean;
  reasons: string[];
  blockedBy: string[];
}

export interface RiskAssessment {
  riskBand: RiskBand;
  score: number;
  reasons: string[];
}

export interface PricePoint {
  date: string;
  close: number;
}

export interface BacktestTrade {
  date: string;
  action: "buy" | "sell";
  price: number;
  units: number;
  cashAfterTrade: number;
}

export interface BacktestMetrics {
  cagr: number;
  annualizedVolatility: number;
  maxDrawdown: number;
  sharpe: number;
  winRate: number;
  turnover: number;
}

export interface BacktestReport {
  strategyName: string;
  horizonYears: number;
  dataPoints: number;
  startingCapital: number;
  endingCapital: number;
  assumptions: string[];
  metrics: BacktestMetrics;
  trades: BacktestTrade[];
  evidenceStrength: EvidenceStrength;
}

export interface BacktestJob {
  id: string;
  userId: string;
  strategyName: string;
  requestedAt: string;
  initialCapital: number;
  assumptions: string[];
  priceSeries: PricePoint[];
  signals: Record<string, StrategySignal>;
}

export interface OcrImport {
  id: string;
  userId: string;
  documentType: "receipt" | "statement";
  status: "pending_review" | "accepted" | "corrected" | "rejected";
  confidence: number;
}

export interface NewsAlert {
  id: string;
  severity: "low" | "medium" | "high";
  headline: string;
  summary: string;
  relatedSymbols: string[];
}

export interface AuditEvent {
  id: string;
  workflow: string;
  actorId: string;
  traceId: string;
  createdAt: string;
  summary: string;
}

import type {
  AgentIntent,
  BacktestJob,
  BacktestReport,
  Goal,
  GoalFundingPlan,
  Recommendation,
  RiskBand
} from "./models.js";

export interface GoalPlanningRequest {
  userId: string;
  asOf: string;
  monthlySurplus: number;
  riskBand: RiskBand;
  goals: Goal[];
  emergencyBufferRate?: number;
}

export interface GoalPlanningResponse {
  asOf: string;
  riskBand: RiskBand;
  reservedBuffer: number;
  allocations: GoalFundingPlan[];
  unallocatedCash: number;
}

export interface RecommendationRequest {
  userId: string;
  goalId: string;
  riskBand: RiskBand;
}

export interface RecommendationResponse {
  recommendations: Recommendation[];
  warnings: string[];
  auditRef: string;
}

export interface AgentTurnRequest {
  userId: string;
  sessionId: string;
  message: string;
  context?: {
    planningRequest?: GoalPlanningRequest;
    backtestJob?: BacktestJob;
  };
}

export interface AgentTurnResponse {
  intent: AgentIntent;
  answer: string;
  warnings: string[];
  auditRef: string;
  toolTrace: string[];
  suggestedActions: string[];
  data?: GoalPlanningResponse | BacktestReport;
}

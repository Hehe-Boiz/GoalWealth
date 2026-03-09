import type {
  AgentTurnRequest,
  AgentTurnResponse,
  BacktestJob,
  BacktestReport,
  GoalPlanningRequest,
  GoalPlanningResponse,
  Recommendation,
  SuitabilityDecision
} from "@goalwealth/domain";

export interface PlannerTool {
  plan(request: GoalPlanningRequest): GoalPlanningResponse;
}

export interface BacktestTool {
  run(job: BacktestJob): BacktestReport;
}

export interface SuitabilityTool {
  check(input: {
    userRiskBand: GoalPlanningRequest["riskBand"];
    productRiskBand: Recommendation["riskBand"];
    liquidityNeed: Recommendation["liquidityNeed"];
    emergencyFundMonths: number;
  }): SuitabilityDecision;
}

export interface ExplanationTool {
  compose(input: {
    request: AgentTurnRequest;
    intent: AgentTurnResponse["intent"];
    toolTrace: string[];
    warnings: string[];
  }): string;
}

export interface AgentToolbox {
  planner: PlannerTool;
  backtest: BacktestTool;
  suitability: SuitabilityTool;
  explanation: ExplanationTool;
}

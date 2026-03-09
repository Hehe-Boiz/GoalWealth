import type {
  AgentTurnRequest,
  BacktestJob,
  GoalPlanningRequest,
  Recommendation
} from "@goalwealth/domain";
import {
  buildPriorityGoalPlan,
  buildSuitabilityDecision,
  runRuleBacktest
} from "@goalwealth/finance-core";
import { GoalWealthAgent } from "./orchestrator.js";
import type { AgentToolbox } from "./toolbox.js";

const agent = new GoalWealthAgent();

const toolbox: AgentToolbox = {
  planner: {
    plan: buildPriorityGoalPlan
  },
  backtest: {
    run: runRuleBacktest
  },
  suitability: {
    check: buildSuitabilityDecision
  },
  explanation: {
    compose: ({ intent, toolTrace, warnings }) => {
      const trace = toolTrace.length > 0 ? toolTrace.join(", ") : "khong goi tool";
      const warningLine = warnings.length > 0 ? ` Canh bao: ${warnings.join(" ")}` : "";

      return `Intent: ${intent}. Tool trace: ${trace}.${warningLine}`;
    }
  }
};

export function handleAgentTurn(request: AgentTurnRequest) {
  return agent.handleTurn(request, toolbox);
}

export function buildDemoPlanningRequest(): GoalPlanningRequest {
  return {
    userId: "user_demo",
    asOf: "2026-03-08",
    monthlySurplus: 7_000_000,
    riskBand: "balanced",
    emergencyBufferRate: 0.1,
    goals: [
      {
        id: "goal_emergency",
        name: "Quy khan cap",
        kind: "emergency_fund",
        targetAmount: 28_000_000,
        currentAmount: 7_000_000,
        targetDate: "2026-07-01",
        priority: "critical",
        riskBand: "conservative",
        minimumMonthlyContribution: 7_000_000,
        liquidityNeed: "high"
      }
    ]
  };
}

export function buildDemoBacktestJob(): BacktestJob {
  return {
    id: "bt_demo",
    userId: "user_demo",
    strategyName: "RSI Reversion Demo",
    requestedAt: "2026-03-08T12:00:00Z",
    initialCapital: 100_000_000,
    assumptions: ["Phi giao dich 0.15%", "Khong dung margin"],
    priceSeries: [
      { date: "2025-01-01", close: 100 },
      { date: "2025-01-02", close: 98 },
      { date: "2025-01-03", close: 101 },
      { date: "2025-01-04", close: 105 }
    ],
    signals: {
      "2025-01-02": "buy",
      "2025-01-04": "sell"
    }
  };
}

export function buildDemoRecommendation(): Recommendation {
  return {
    id: "rec_demo",
    kind: "fund",
    title: "ETF can bang cho muc tieu trung han",
    goalId: "goal_laptop",
    riskBand: "balanced",
    liquidityNeed: "medium",
    rationale: [
      "Phu hop thoi han tren 6 thang",
      "Phi thap hon so voi mot so quy chu dong"
    ],
    assumptions: ["Thi truong on dinh", "Khong can thanh khoan ngay lap tuc"],
    alternatives: ["Tien gui ngan han", "Quy trai phieu ngan han"],
    evidenceRefs: ["bt_demo"]
  };
}

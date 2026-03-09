import { loadEnvironment, serviceRegistry } from "@goalwealth/config";
import type { Goal, PricePoint, StrategySignal } from "@goalwealth/domain";
import { buildPriorityGoalPlan, runRuleBacktest } from "@goalwealth/finance-core";

export interface HttpResponse {
  statusCode: number;
  body: unknown;
}

const demoGoals: Goal[] = [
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
  },
  {
    id: "goal_laptop",
    name: "Mua laptop",
    kind: "purchase",
    targetAmount: 20_000_000,
    currentAmount: 2_000_000,
    targetDate: "2026-11-01",
    priority: "high",
    riskBand: "balanced",
    minimumMonthlyContribution: 2_500_000,
    liquidityNeed: "medium"
  },
  {
    id: "goal_retirement",
    name: "Huu tri",
    kind: "retirement",
    targetAmount: 500_000_000,
    currentAmount: 12_000_000,
    targetDate: "2045-01-01",
    priority: "low",
    riskBand: "growth",
    liquidityNeed: "low"
  }
];

const demoPriceSeries: PricePoint[] = [
  { date: "2025-01-01", close: 100 },
  { date: "2025-01-02", close: 98 },
  { date: "2025-01-03", close: 101 },
  { date: "2025-01-04", close: 105 },
  { date: "2025-01-05", close: 103 },
  { date: "2025-01-06", close: 108 }
];

const demoSignals: Record<string, StrategySignal> = {
  "2025-01-02": "buy",
  "2025-01-04": "sell",
  "2025-01-05": "buy",
  "2025-01-06": "sell"
};

export async function routeRequest(method: string, rawUrl: string): Promise<HttpResponse> {
  const url = new URL(rawUrl, "http://localhost");

  if (method === "GET" && url.pathname === "/health") {
    return {
      statusCode: 200,
      body: {
        status: "ok",
        service: "@goalwealth/api",
        stage: loadEnvironment().appStage
      }
    };
  }

  if (method === "GET" && url.pathname === "/v1/meta") {
    return {
      statusCode: 200,
      body: {
        modules: serviceRegistry,
        documents: [
          "docs/PROJECT_BASELINE.md",
          "docs/KE_HOACH_TRIEN_KHAI_CHI_TIET.md",
          "docs/ARCHITECTURE.md"
        ],
        nextMilestones: [
          "Domain models",
          "Goal planner",
          "Backtest worker",
          "Agent runtime"
        ]
      }
    };
  }

  if (method === "GET" && url.pathname === "/v1/demo/planner") {
    return {
      statusCode: 200,
      body: buildPriorityGoalPlan({
        userId: "user_demo",
        asOf: "2026-03-08",
        monthlySurplus: 7_000_000,
        riskBand: "balanced",
        goals: demoGoals,
        emergencyBufferRate: 0.1
      })
    };
  }

  if (method === "GET" && url.pathname === "/v1/demo/backtest") {
    return {
      statusCode: 200,
      body: runRuleBacktest({
        strategyName: "RSI Reversion Demo",
        initialCapital: 100_000_000,
        priceSeries: demoPriceSeries,
        signals: demoSignals,
        assumptions: ["Phi giao dich 0.15%", "Khong tinh thue", "Khong su dung margin"]
      })
    };
  }

  return {
    statusCode: 404,
    body: {
      status: "not_found",
      message: `Route ${method} ${url.pathname} chua duoc dinh nghia`
    }
  };
}

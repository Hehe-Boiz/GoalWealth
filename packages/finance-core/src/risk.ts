import type {
  FinancialSnapshot,
  LiquidityNeed,
  RiskAssessment,
  RiskBand,
  SuitabilityDecision
} from "@goalwealth/domain";

const RISK_ORDER: RiskBand[] = ["conservative", "balanced", "growth", "aggressive"];

export function calculateRiskAssessment(input: {
  questionnaireScore: number;
  snapshot: FinancialSnapshot;
  planDisciplineScore?: number;
}): RiskAssessment {
  const emergencyWeight = Math.min(input.snapshot.emergencyFundMonths / 6, 1);
  const leveragePenalty = input.snapshot.totalLiabilities > input.snapshot.totalAssets ? 0.2 : 0;
  const behaviorBoost = (input.planDisciplineScore ?? 50) / 100;
  const normalizedQuestionnaire = Math.max(Math.min(input.questionnaireScore, 100), 0) / 100;
  const score = Math.max(
    0,
    Math.min(100, Math.round((normalizedQuestionnaire * 0.5 + emergencyWeight * 0.3 + behaviorBoost * 0.2 - leveragePenalty) * 100))
  );

  return {
    riskBand: scoreToRiskBand(score),
    score,
    reasons: [
      `Questionnaire score: ${input.questionnaireScore}`,
      `Emergency fund months: ${input.snapshot.emergencyFundMonths}`,
      `Behavior score: ${input.planDisciplineScore ?? 50}`
    ]
  };
}

export function buildSuitabilityDecision(input: {
  userRiskBand: RiskBand;
  productRiskBand: RiskBand;
  liquidityNeed: LiquidityNeed;
  emergencyFundMonths: number;
}): SuitabilityDecision {
  const reasons: string[] = [];
  const blockedBy: string[] = [];

  if (RISK_ORDER.indexOf(input.productRiskBand) > RISK_ORDER.indexOf(input.userRiskBand)) {
    blockedBy.push("risk_band");
    reasons.push("San pham vuot qua khau vi rui ro hien tai cua nguoi dung.");
  }

  if (input.liquidityNeed === "high" && input.emergencyFundMonths < 3) {
    blockedBy.push("liquidity");
    reasons.push("Nguoi dung can thanh khoan cao nhung quy khan cap chua du lon.");
  }

  if (blockedBy.length === 0) {
    reasons.push("Khuyen nghi phu hop voi rui ro va nhu cau thanh khoan hien tai.");
  }

  return {
    allowed: blockedBy.length === 0,
    reasons,
    blockedBy
  };
}

function scoreToRiskBand(score: number): RiskBand {
  if (score < 30) {
    return "conservative";
  }

  if (score < 55) {
    return "balanced";
  }

  if (score < 80) {
    return "growth";
  }

  return "aggressive";
}

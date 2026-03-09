import type {
  Goal,
  GoalFundingPlan,
  GoalPlanningRequest,
  GoalPlanningResponse,
  GoalPriority
} from "@goalwealth/domain";

const PRIORITY_SCORE: Record<GoalPriority, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1
};

export function buildPriorityGoalPlan(request: GoalPlanningRequest): GoalPlanningResponse {
  const reservedBuffer = roundMoney(request.monthlySurplus * (request.emergencyBufferRate ?? 0));
  let remainingBudget = roundMoney(request.monthlySurplus - reservedBuffer);

  const orderedGoals = [...request.goals].sort((left, right) => {
    const priorityDelta = PRIORITY_SCORE[right.priority] - PRIORITY_SCORE[left.priority];

    if (priorityDelta !== 0) {
      return priorityDelta;
    }

    return new Date(left.targetDate).getTime() - new Date(right.targetDate).getTime();
  });

  const allocations = orderedGoals.map((goal) => {
    const requiredContribution = calculateRequiredMonthlyContribution(goal, request.asOf);
    const recommendedContribution = roundMoney(Math.min(requiredContribution, remainingBudget));
    remainingBudget = roundMoney(remainingBudget - recommendedContribution);

    return buildFundingPlan(goal, requiredContribution, recommendedContribution);
  });

  return {
    asOf: request.asOf,
    riskBand: request.riskBand,
    reservedBuffer,
    allocations,
    unallocatedCash: remainingBudget
  };
}

function buildFundingPlan(
  goal: Goal,
  requiredContribution: number,
  recommendedContribution: number
): GoalFundingPlan {
  const remainingAmount = Math.max(goal.targetAmount - goal.currentAmount, 0);

  if (remainingAmount === 0) {
    return {
      goalId: goal.id,
      recommendedMonthlyContribution: 0,
      requiredMonthlyContribution: 0,
      projectedCompletionMonths: 0,
      status: "achieved",
      reason: "Muc tieu da duoc tai tro."
    };
  }

  if (recommendedContribution === 0) {
    return {
      goalId: goal.id,
      recommendedMonthlyContribution: 0,
      requiredMonthlyContribution: requiredContribution,
      projectedCompletionMonths: null,
      status: "blocked",
      reason: "Khong con ngan sach hang thang sau khi da uu tien muc tieu cao hon."
    };
  }

  const projectedCompletionMonths = Math.ceil(remainingAmount / recommendedContribution);

  return {
    goalId: goal.id,
    recommendedMonthlyContribution: recommendedContribution,
    requiredMonthlyContribution: requiredContribution,
    projectedCompletionMonths,
    status: recommendedContribution >= requiredContribution ? "on_track" : "underfunded",
    reason:
      recommendedContribution >= requiredContribution
        ? "Muc tieu dang duoc tai tro dung tien do."
        : "Muc tieu can them dong gop de dat deadline."
  };
}

function calculateRequiredMonthlyContribution(goal: Goal, asOf: string): number {
  const remainingAmount = Math.max(goal.targetAmount - goal.currentAmount, 0);
  const monthsRemaining = Math.max(monthsBetween(asOf, goal.targetDate), 1);
  const baseline = remainingAmount / monthsRemaining;
  const minimum = goal.minimumMonthlyContribution ?? 0;

  return roundMoney(Math.max(baseline, minimum));
}

function monthsBetween(fromDate: string, toDate: string): number {
  const from = new Date(fromDate);
  const to = new Date(toDate);

  return (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
}

function roundMoney(amount: number): number {
  return Math.round(amount * 100) / 100;
}

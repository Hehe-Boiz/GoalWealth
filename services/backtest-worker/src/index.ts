import type { BacktestJob } from "@goalwealth/domain";
import { runRuleBacktest } from "@goalwealth/finance-core";

export interface BacktestJobResult {
  jobId: string;
  status: "completed";
  completedAt: string;
  report: ReturnType<typeof runRuleBacktest>;
}

export function handleBacktestJob(job: BacktestJob): BacktestJobResult {
  return {
    jobId: job.id,
    status: "completed",
    completedAt: new Date().toISOString(),
    report: runRuleBacktest(job)
  };
}

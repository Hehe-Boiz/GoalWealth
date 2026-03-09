import type {
  AgentIntent,
  AgentTurnRequest,
  AgentTurnResponse,
  BacktestJob
} from "@goalwealth/domain";
import type { AgentToolbox } from "./toolbox.js";

const INTENT_KEYWORDS: Array<[AgentIntent, RegExp]> = [
  ["goal_planning", /(muc tieu|k[eế] ho[aạ]ch|goal|planner)/i],
  ["backtest_request", /(backtest|rsi|chien luoc|chi[eế]n l[uượ]c)/i],
  ["watchlist_help", /(watchlist|c[aả]nh b[aá]o|trigger)/i],
  ["explanation", /(v[iì] sao|gi[aả]i th[ií]ch|why)/i]
];

export class GoalWealthAgent {
  detectIntent(message: string): AgentIntent {
    for (const [intent, pattern] of INTENT_KEYWORDS) {
      if (pattern.test(message)) {
        return intent;
      }
    }

    return "general_support";
  }

  handleTurn(request: AgentTurnRequest, toolbox: AgentToolbox): AgentTurnResponse {
    const intent = this.detectIntent(request.message);
    const warnings: string[] = [];
    const toolTrace: string[] = [];
    const suggestedActions: string[] = [];

    if (intent === "goal_planning" && request.context?.planningRequest) {
      const planning = toolbox.planner.plan(request.context.planningRequest);
      toolTrace.push("planner.plan");
      suggestedActions.push("Xem lai monthly plan", "Cap nhat priority neu can");

      return {
        intent,
        answer: toolbox.explanation.compose({
          request,
          intent,
          toolTrace,
          warnings
        }),
        warnings,
        auditRef: `aud_${request.sessionId}`,
        toolTrace,
        suggestedActions,
        data: planning
      };
    }

    if (intent === "backtest_request" && request.context?.backtestJob) {
      const report = toolbox.backtest.run(request.context.backtestJob as BacktestJob);
      toolTrace.push("backtest.run");
      warnings.push("Hieu suat qua khu khong dam bao ket qua tuong lai.");
      suggestedActions.push("Doc assumptions", "So sanh voi phuong an an toan hon");

      return {
        intent,
        answer: toolbox.explanation.compose({
          request,
          intent,
          toolTrace,
          warnings
        }),
        warnings,
        auditRef: `aud_${request.sessionId}`,
        toolTrace,
        suggestedActions,
        data: report
      };
    }

    return {
      intent,
      answer: toolbox.explanation.compose({
        request,
        intent,
        toolTrace,
        warnings
      }),
      warnings,
      auditRef: `aud_${request.sessionId}`,
      toolTrace,
      suggestedActions: ["Chia se them muc tieu", "Yeu cau ke hoach hoac backtest cu the"]
    };
  }
}

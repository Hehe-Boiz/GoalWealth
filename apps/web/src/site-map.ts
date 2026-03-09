export interface RouteDefinition {
  id: string;
  path: string;
  title: string;
  goal: string;
  widgets: string[];
}

export const appRoutes: RouteDefinition[] = [
  {
    id: "onboarding",
    path: "/onboarding",
    title: "Onboarding tai chinh",
    goal: "Thu thap ho so tai chinh, risk va muc tieu",
    widgets: ["profile-form", "snapshot-form", "risk-questionnaire", "goal-intake"]
  },
  {
    id: "dashboard",
    path: "/dashboard",
    title: "Tong quan tai chinh",
    goal: "Tong hop net worth, goals, alerts va recommendations",
    widgets: ["net-worth-card", "goal-progress", "alert-feed", "recommendation-summary"]
  },
  {
    id: "planner",
    path: "/planner",
    title: "Goal planner",
    goal: "Hien thi ke hoach tiet kiem nhieu muc tieu",
    widgets: ["goal-list", "monthly-plan", "funding-gap", "priority-explanation"]
  },
  {
    id: "watchlist",
    path: "/watchlist",
    title: "Watchlist va alerts",
    goal: "Quan ly trigger gia, RSI va events",
    widgets: ["rule-list", "alert-timeline", "market-context"]
  },
  {
    id: "evidence",
    path: "/evidence",
    title: "Bang chung backtest",
    goal: "Hien thi metrics, assumptions va canh bao",
    widgets: ["metrics-grid", "trade-summary", "assumptions-panel", "warning-banner"]
  }
];

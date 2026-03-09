# MVP Roadmap

Khung tiến độ này được chi tiết hóa từ kế hoạch 8 tuần trong proposal.

## 1. Mục tiêu từng pha

| Tuần | Mục tiêu | Đầu ra cần có |
| --- | --- | --- |
| 1 | Foundation | Repo base, docs, domain model, workspace, env contract |
| 2 | Onboarding và profile | User profile, financial snapshot, risk questionnaire, goal intake |
| 3 | Goal planner | Priority-based plan, monthly contribution schedule, goal feasibility |
| 4 | Recommendation và watchlist | Product ranking skeleton, stock watchlist, explanation templates |
| 5 | Backtest evidence | Async backtest job, metrics store, recommendation evidence panel |
| 6 | OCR và ingestion | Upload flow, extraction contract, transaction reconciliation |
| 7 | News và alerts | News pipeline, impact scoring, alert delivery |
| 8 | Guardrails và hardening | Suitability gate, audit trail, fallback paths, demo polish |

## 2. Track song song

### Product và UX

- Finalize onboarding flow.
- Define dashboard widgets.
- Chốt phân loại thông báo và explanation card.

### Core finance

- Priority goal planner.
- Suitability rules.
- Asset allocation và rebalance proposal.
- Backtest metrics và assumptions.

### Platform

- Auth boundary.
- Eventing.
- Storage segmentation.
- Monitoring và audit.

## 3. Release gates

### Gate A: Planner demo

- Hoàn thành onboarding mock data.
- Trả được plan nhiều mục tiêu.
- Hiển thị được lý do phân bổ.

### Gate B: Evidence demo

- Chạy được backtest cho chiến lược rule-based.
- Lưu và hiển thị được metrics cùng assumptions.
- Có cảnh báo “past performance does not guarantee future results”.

### Gate C: Ops demo

- OCR ingest hoạt động với luồng manual review.
- News alerts có threshold.
- Audit và refusal logs có thể truy vết.

## 4. Tiêu chí “MVP có thể demo”

- User tạo được profile và ít nhất 2 goals.
- Hệ thống tạo được monthly plan có ưu tiên.
- User tạo được watchlist rule.
- Ít nhất 1 recommendation có bằng chứng backtest.
- User upload được 1 sao kê và thấy snapshot thay đổi.
- Ít nhất 1 news alert được route đúng ngữ cảnh.

## 5. Công việc cần chốt sớm

- Chốt stack frontend để bắt đầu `apps/web`.
- Chốt provider market hoặc news data cho feed MVP.
- Chốt schema auth và role.
- Chốt low-fidelity mockup cho 5 màn hình chính.

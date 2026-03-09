# API Surface

Tài liệu này định nghĩa boundary dự kiến cho MVP. Đây chưa phải OpenAPI chốt, nhưng đủ để phát triển route và event sau này.

## 1. HTTP endpoints dự kiến

| Method | Path | Mô tả |
| --- | --- | --- |
| `GET` | `/health` | Health check cho repo base |
| `GET` | `/v1/meta` | Trả module map và roadmap cảnh báo |
| `POST` | `/v1/onboarding/profile` | Tạo hoặc ghi đè user profile và consent |
| `POST` | `/v1/onboarding/snapshot` | Ghi financial snapshot |
| `POST` | `/v1/goals` | Tạo goal |
| `POST` | `/v1/goals/plan` | Tạo monthly plan nhiều mục tiêu |
| `POST` | `/v1/watchlist/rules` | Tạo rule giá, indicator hoặc event |
| `POST` | `/v1/recommendations/products` | Gợi ý sản phẩm theo mục tiêu |
| `POST` | `/v1/backtests` | Tạo async backtest job |
| `GET` | `/v1/backtests/:jobId` | Lấy kết quả backtest |
| `POST` | `/v1/documents/ocr/uploads` | Khởi tạo upload OCR |
| `GET` | `/v1/alerts` | Lấy alerts và news events |
| `POST` | `/v1/chat/sessions/:sessionId/messages` | Gửi message vào agent runtime |
| `GET` | `/v1/audit/events` | Truy vết event và policy decisions |

## 2. Event contracts dự kiến

| Topic | Producer | Consumer | Payload chính |
| --- | --- | --- | --- |
| `goal.plan.requested` | API | Agent hoặc planner | user, goals, monthly surplus |
| `backtest.requested` | API hoặc agent | Backtest worker | strategy, market universe, horizon |
| `backtest.completed` | Worker | API hoặc notifications | metrics, evidence strength, assumptions |
| `ocr.uploaded` | API | OCR worker | document metadata, user reference |
| `ocr.normalized` | OCR worker | API hoặc planner | extracted transactions, confidence |
| `news.impact.detected` | News worker | Alert service | article, impact score, affected positions hoặc goals |
| `audit.event.recorded` | API, agent hoặc worker | Audit sink | workflow, action, policy, trace ids |

## 3. Response pattern nên giữ thống nhất

Mỗi endpoint nghiệp vụ nên trả về:

- `requestId`
- `status`
- `data`
- `warnings`
- `auditRef`

## 4. Ví dụ response cho planner

```json
{
  "requestId": "req_123",
  "status": "ok",
  "data": {
    "riskBand": "balanced",
    "reservedBuffer": 700000,
    "allocations": [
      {
        "goalId": "goal_emergency",
        "recommendedMonthlyContribution": 6300000,
        "requiredMonthlyContribution": 6300000,
        "status": "on_track"
      }
    ]
  },
  "warnings": [],
  "auditRef": "aud_123"
}
```

## 5. Ví dụ response cho backtest

```json
{
  "requestId": "req_456",
  "status": "completed",
  "data": {
    "jobId": "bt_001",
    "strategyName": "RSI Reversion",
    "horizonYears": 5,
    "metrics": {
      "cagr": 0.12,
      "maxDrawdown": 0.09,
      "sharpe": 0.8
    },
    "evidenceStrength": "moderate"
  },
  "warnings": [
    "Past performance does not guarantee future results."
  ],
  "auditRef": "aud_456"
}
```

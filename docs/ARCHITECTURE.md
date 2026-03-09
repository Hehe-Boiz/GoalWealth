# Kiến Trúc

## 1. Kiến trúc mục tiêu

GoalWealth được chia thành các lớp rõ ràng:

- Presentation: web onboarding, dashboard, watchlist, upload, notifications.
- API boundary: auth, validation, request orchestration, query views.
- Agent runtime: intent understanding, tool planning, guardrails, explanation.
- Deterministic finance core: planner, suitability, allocation, scoring, backtest.
- Async services: OCR ingest, news pipeline, backtest jobs, alerts.
- Data platform: transactional store, session store, raw object storage, search.
- Governance: audit log, policy rules, monitoring, incident visibility.

## 2. Sơ đồ tổng quan

```mermaid
flowchart LR
    U[Người dùng] --> W[Web App]
    W --> A[API Layer]
    A --> G[Agent Runtime]
    A --> Q[Read Models]
    G --> P[Planner Tool]
    G --> B[Backtest Tool]
    G --> O[OCR Tool]
    G --> N[News Tool]
    G --> S[Suitability và Guardrails]
    P --> C[Finance Core]
    B --> C
    O --> R[(Raw Documents trên S3)]
    N --> X[(News Index)]
    A --> D[(Aurora hoặc RDS)]
    G --> M[(Session Memory trên DynamoDB)]
    A --> E[Event Bus]
    E --> BW[Backtest Worker]
    E --> NW[News Worker]
    E --> OW[OCR Worker]
    BW --> D
    NW --> D
    OW --> D
    A --> T[Audit Trail]
```

## 3. Service boundary đề xuất

### `apps/web`

- Onboarding multi-step.
- Goal dashboard và net worth snapshot.
- Watchlist, alerts, uploads, backtest evidence viewer.
- Decision log UI: “vì sao agent khuyến nghị như vậy”.

### `apps/api`

- Entry point cho client.
- Auth boundary, validation, rate limit, idempotency.
- Route command và request sang agent hoặc worker.
- Cung cấp read models cho dashboard, alerts, audit.

### `services/agent`

- Parse intent và route theo workflow.
- Ghép context từ profile, goals, holdings, alerts, market và news.
- Gọi deterministic tools trước khi tổng hợp explanation.
- Chạy guardrails trước khi trả kết quả.

### `services/backtest-worker`

- Nhận job async từ queue hoặc event bus.
- Chạy simulation tối thiểu 5 năm.
- Lưu report metrics, assumptions, trade log tóm tắt.
- Đẩy notification khi xong.

### `packages/finance-core`

- Priority goal planner.
- Rule-based backtest.
- Risk và suitability helper.
- Scoring helper cho recommendation và alerts.

## 4. Luồng nghiệp vụ quan trọng

### Chat tư vấn và lập kế hoạch

1. Người dùng gửi message qua web.
2. API xác thực và tải context user.
3. Agent xác định ý định: onboarding, planning, watchlist, recommendation hoặc explanation.
4. Agent gọi planner, suitability hoặc product ranking.
5. Guardrails kiểm tra risk band, liquidity và policy.
6. Agent trả về khuyến nghị, giải thích và next action.
7. API ghi audit log.

### Backtest bằng chứng

1. Người dùng yêu cầu đánh giá chiến lược.
2. API tạo `backtest job`.
3. Worker tải dữ liệu giá, chạy simulation và tính metrics.
4. Report được lưu và gắn vào recommendation.
5. Người dùng nhận kết quả với timestamp, assumptions và cảnh báo.

### OCR cập nhật cashflow

1. Người dùng upload screenshot sao kê hoặc biên lai.
2. API lưu raw file vào object store.
3. OCR worker trích field có confidence.
4. Kết quả được map vào transaction và chờ manual review nếu confidence thấp.
5. Financial snapshot và goal feasibility được cập nhật.

### News monitoring

1. News worker lấy tin theo lịch.
2. Tin được tóm tắt, classifier chấm impact score.
3. System đối chiếu holdings, goals và user context.
4. Chỉ alert các sự kiện impact cao.

## 5. Mapping AWS

| Logical component | Hướng AWS |
| --- | --- |
| Web hosting | S3 + CloudFront hoặc app platform tùy stack frontend |
| Public API | API Gateway |
| Auth | Cognito |
| API compute | Lambda hoặc container service |
| Agent orchestration | Bedrock + application runtime + Step Functions |
| Async jobs | EventBridge + SQS/SNS + Lambda hoặc container |
| Raw file storage | S3 |
| Core relational data | Aurora/RDS |
| Session memory | DynamoDB |
| Search hoặc retrieval | OpenSearch |
| OCR | Textract |
| Observability | CloudWatch + audit sink |

## 6. Nguyên tắc kiến trúc

- Deterministic trước generative cho tính toán tài chính.
- Tool output phải có cấu trúc để giảm prompt injection.
- PII không đi trực tiếp vào prompt nếu không cần thiết.
- Async hóa backtest, OCR và news processing.
- Mọi khuyến nghị quan trọng phải có evidence và audit trail.
- Degradation mode phải rõ khi thiếu dữ liệu hoặc service lỗi.

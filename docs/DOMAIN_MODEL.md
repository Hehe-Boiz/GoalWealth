# Domain Model

## 1. Các thực thể cốt lõi

```mermaid
erDiagram
    USER ||--o{ FINANCIAL_SNAPSHOT : owns
    USER ||--o{ GOAL : defines
    USER ||--o{ PORTFOLIO : owns
    USER ||--o{ WATCHLIST_RULE : configures
    USER ||--o{ OCR_IMPORT : uploads
    USER ||--o{ NEWS_ALERT : receives
    USER ||--o{ AUDIT_EVENT : generates
    GOAL ||--o{ GOAL_FUNDING_PLAN : produces
    PORTFOLIO ||--o{ POSITION : contains
    GOAL ||--o{ RECOMMENDATION : informs
    RECOMMENDATION ||--|| BACKTEST_REPORT : cites
```

## 2. Tóm tắt entity

### User

- Identity, consent, locale, coaching preferences.
- Không đưa PII thẳng vào AI layer nếu không cần.

### Financial snapshot

- Monthly income, fixed expense, variable expense, emergency fund months.
- Total assets, liabilities, available cash, monthly surplus.

### Goal

- Loại mục tiêu, số tiền mục tiêu, hạn đạt, ưu tiên, risk band.
- Có thể có `minimumMonthlyContribution` và `liquidityNeed`.

### Portfolio và position

- Danh mục theo user hoặc theo từng goal.
- Vị thế theo asset class và mã sản phẩm.

### Recommendation

- Loại khuyến nghị: deposit, fund, ETF, insurance, watchlist action, rebalance.
- Bắt buộc có rationale, risk summary, assumptions, alternatives.

### Backtest report

- Strategy name, horizon years, metrics, assumptions, evidence strength.
- Có timestamp và data freshness.

### OCR import

- Nguồn file, loại tài liệu, confidence, review status, extracted fields.

### News alert

- Nguồn tin, mức độ tác động, holdings hoặc goals bị ảnh hưởng, recommended action.

### Audit event

- Actor, workflow, tool calls, output summary, policy decision, timestamps.

## 3. Data ownership

| Entity | Sở hữu logic | Lưu trữ chính |
| --- | --- | --- |
| User, goals, portfolios | API + domain services | Aurora hoặc RDS |
| Session memory | Agent service | DynamoDB |
| Raw uploads | OCR pipeline | S3 |
| News index | News pipeline | OpenSearch + relational metadata |
| Audit trail | API + agent | Dedicated audit store hoặc append-only log |

## 4. Invariants cần giữ

- Goal priority không được trùng nếu planner dùng strict ordering.
- Recommendation phải có evidence nếu là strategy dạng luật.
- Không tạo recommendation vượt risk band hoặc liquidity need.
- OCR import confidence thấp phải có review state, không auto-post vào snapshot.
- News alert chỉ gửi khi impact score vượt threshold và có context liên quan.

## 5. Dữ liệu cần tách PII

- Họ tên, email, số điện thoại, CCCD hoặc mã số khách hàng.
- File raw có thể chứa PII và phải lưu riêng.
- Prompt log không chứa full raw document nếu không cần thiết.

# Backlog

Trạng thái đề xuất: `todo`, `in_progress`, `blocked`, `done`.

## Foundation

| ID | Hạng mục | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| FND-01 | Tạo monorepo structure | done | Đã có `apps`, `services`, `packages`, `infra`, `docs` |
| FND-02 | Định nghĩa domain entities và workflow DTO | done | Đã tạo trong `packages/domain` |
| FND-03 | Thêm finance-core planner và backtest skeleton | done | Đã tạo trong `packages/finance-core` |
| FND-04 | Chốt frontend framework | todo | Chưa quyết định |
| FND-05 | Chốt tooling baseline | todo | TypeScript, lint, test runner chưa khóa |

## Product

| ID | Hạng mục | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| PRD-01 | Thiết kế onboarding journey | todo | Thu hoặc chi, tài sản hoặc nợ, risk intake, consent |
| PRD-02 | Định nghĩa dashboard IA | todo | Net worth, goals, alerts, watchlist, audit summary |
| PRD-03 | Thiết kế recommendation card schema | todo | Lý do, rủi ro, assumptions, alternatives |
| PRD-04 | Định nghĩa coaching score UX | todo | Badge, level, opt-in wording |

## API và services

| ID | Hạng mục | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| API-01 | Implement health và meta routes | done | Đã có trong `apps/api/src/routes.ts` |
| API-02 | Thêm onboarding routes | todo | Profile, snapshot, goals, risk intake |
| API-03 | Thêm planning route | todo | Tạo monthly goal plan |
| API-04 | Thêm watchlist route | todo | Tạo, sửa, xóa rule |
| API-05 | Thêm backtest job endpoints | todo | Create job + fetch result |
| API-06 | Thêm OCR upload initiation route | todo | Tạo upload URL và ingest record |

## Agent và guardrails

| ID | Hạng mục | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| AGT-01 | Implement intent classification baseline | done | Rule-based starter đã có trong `services/agent` |
| AGT-02 | Thêm tool execution policy | todo | Cho phép hoặc chặn theo intent |
| AGT-03 | Thêm suitability checks | todo | Risk band, liquidity, product constraint |
| AGT-04 | Thêm refusal policy và policy reason codes | todo | Compliance và market-abuse refusal |
| AGT-05 | Thêm explanation composer | todo | Inputs, assumptions, uncertainty, alternatives |

## Data và async

| ID | Hạng mục | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| DAT-01 | Tạo relational schema draft | todo | Users, goals, holdings, recommendations, alerts |
| DAT-02 | Định nghĩa event bus topics | todo | Backtest requested, OCR completed, alert emitted |
| DAT-03 | Xây OCR normalization mapper | todo | Confidence threshold và review status |
| DAT-04 | Xây news impact scorer | todo | Context-aware severity |
| DAT-05 | Thêm audit event sink | todo | Prompt, tool call, recommendation summary |

## Demo readiness

| ID | Hạng mục | Trạng thái | Ghi chú |
| --- | --- | --- | --- |
| DEMO-01 | Seed realistic demo data | todo | 3 user personas và 2 portfolio mẫu |
| DEMO-02 | Tạo one end-to-end scenario | todo | Onboarding → planner → backtest → alert |
| DEMO-03 | Chuẩn bị fallback states | todo | Stale data, OCR low confidence, weak backtest |

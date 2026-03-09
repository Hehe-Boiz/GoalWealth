# GoalWealth Project Baseline

Cập nhật lần cuối: 2026-03-08  
Trạng thái hiện tại: Foundation setup  
Nguồn scope: `GoalWealth_Proposal_VI.docx.pdf`

## 1. Mục tiêu sản phẩm

GoalWealth là nền tảng tư vấn tài chính cá nhân hóa theo mục tiêu, kết hợp agentic AI, planner nhiều mục tiêu, gợi ý sản phẩm có giải thích, backtest tối thiểu 5 năm, OCR cho sao kê hoặc biên lai và theo dõi tin tức kinh tế.

Giá trị cốt lõi của MVP:

- Cá nhân hóa khuyến nghị dựa trên hồ sơ tài chính, mục tiêu, rủi ro và bối cảnh thay đổi.
- Mọi khuyến nghị dạng rule-based phải có bằng chứng backtest trước khi đề xuất áp dụng.
- Mọi quyết định quan trọng phải có giải thích, rủi ro chính và dấu vết kiểm toán.
- Hệ thống ưu tiên coaching và cảnh báo, không tự động đặt lệnh giao dịch.

## 2. Scope MVP

### Trong phạm vi

- Onboarding tài chính cá nhân: thu, chi, tài sản, nợ, quỹ khẩn cấp, mục tiêu.
- Chat tư vấn có bộ nhớ và biết dùng công cụ.
- Goal planner nhiều mục tiêu có thứ tự ưu tiên.
- Gợi ý sản phẩm tài chính theo mục tiêu, thời hạn và risk band.
- Watchlist có trigger giá hoặc chỉ báo và giải thích hành động đề xuất.
- Engine tái cân bằng danh mục theo mục tiêu.
- OCR ingest cho sao kê hoặc biên lai để cập nhật cashflow.
- News monitoring, scoring và alert.
- Guardrails, suitability checks, audit log và policy refusal.
- Internal discipline score và badge hoặc coaching.
- Backtest 5 năm cho chiến lược dạng luật.

### Ngoài phạm vi MVP

- Đặt lệnh, chuyển tiền hoặc thi hành giao dịch không có xác nhận rõ ràng.
- Tư vấn thuế và pháp lý.
- HFT, tạo lập thị trường, execution algos.
- Cam kết lợi nhuận hoặc giới hạn rủi ro tuyệt đối.

## 3. Kết quả cần có sau foundation

- Repo có monorepo structure rõ cho `web`, `api`, `agent`, `worker`, `packages`, `infra`.
- Có data contract cơ bản cho user, goal, portfolio, recommendation, backtest, alert và audit.
- Có khung logic ban đầu cho planner ưu tiên và backtest engine.
- Có bộ tài liệu sống trong `docs` làm nguồn cập nhật tập trung.

## 4. Streams chính của MVP

| Stream | Mục tiêu | Thành phần repo |
| --- | --- | --- |
| Client experience | Onboarding, dashboard, goal journey, watchlist, upload | `apps/web` |
| API layer | Route, auth boundary, orchestration entrypoint, read models | `apps/api` |
| Agent runtime | Intent routing, tool selection, explanation, guardrails | `services/agent` |
| Simulation | Backtest, async jobs, metrics, notifications | `services/backtest-worker` |
| Finance core | Goal planning, suitability, allocation helpers | `packages/finance-core` |
| Shared domain | Entities, DTO, workflow contracts | `packages/domain` |
| Platform | Env, service registry, AWS decomposition | `packages/config`, `infra/aws` |

## 5. Giả định hiện tại

| Chủ đề | Giả định đang dùng |
| --- | --- |
| Kiểu repo | Monorepo sử dụng workspace pattern |
| Backend runtime | Node.js + TypeScript cho API, agent, worker |
| Frontend | Sẽ phát triển trong `apps/web`; hiện tại base tập trung route map và feature map |
| Cloud target | AWS-first: API Gateway, Cognito, Lambda hoặc container, Step Functions, S3, Aurora/RDS, DynamoDB, OpenSearch, SNS |
| Dữ liệu | PII tách riêng, token hóa; AI layer ưu tiên feature suy diễn |
| Security | Guardrails và audit là requirement bắt buộc, không để cuối |

## 6. Tài liệu thực thi chi tiết

- `KE_HOACH_TRIEN_KHAI_CHI_TIET.md`

## 7. Tiêu chí chấp nhận cho baseline này

- [x] Có root workspace config.
- [x] Có skeleton code cho API, agent, worker và packages.
- [x] Có docs biểu diễn architecture, roadmap, backlog, data model, API.
- [x] Có danh sách next steps để tiếp tục xây dựng MVP.
- [ ] Chốt stack frontend cụ thể.
- [ ] Chốt provider market hoặc news data cho MVP.
- [ ] Chốt schema auth và PII vault.

## 8. Rủi ro cần theo dõi sớm

| Rủi ro | Tác động | Hướng giảm thiểu |
| --- | --- | --- |
| Hallucination hoặc gợi ý sai | Mất niềm tin, rủi ro tuân thủ | Retrieval + finance-core deterministic + suitability checks + refusal policy |
| Dữ liệu thị trường cũ | Khuyến nghị sai, alert sai | Timestamp, freshness check, stale-data fallback |
| Prompt injection từ news hoặc document | Tool misuse | Treat external text as untrusted, structured extraction, policy gate |
| OCR noise | Sai cashflow và net worth | Confidence threshold, review step, manual correction UI |
| Scope MVP quá rộng | Chậm tiến độ | Ưu tiên onboarding, planner, watchlist, backtest và explanation trước |

## 9. Quy ước cập nhật về sau

Mỗi khi team thay đổi hoặc thêm work:

1. Sửa mục `Cập nhật lần cuối`.
2. Cập nhật bảng scope nếu có thay đổi trong hoặc ngoài phạm vi.
3. Sửa `BACKLOG.md` và `MVP_ROADMAP.md` nếu đổi ưu tiên.
4. Ghi thêm vào `DECISION_LOG.md` nếu có quyết định kiến trúc hoặc sản phẩm.
5. Nếu đổi data contract hoặc API, cập nhật `DOMAIN_MODEL.md` và `API_SURFACE.md`.

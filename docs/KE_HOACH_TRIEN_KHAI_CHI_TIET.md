# Kế Hoạch Triển Khai Chi Tiết

Cập nhật lần cuối: 2026-03-08  
Trạng thái: Draft để thực thi  
Phạm vi: MVP theo `GoalWealth_Proposal_VI.docx.pdf`

## 1. Mục đích của tài liệu

Tài liệu này chuyển proposal thành work breakdown có thể làm từng bước. Nó dùng để:

- Xác định thứ tự triển khai và critical path.
- Ghi rõ output phải tạo ở từng bước.
- Theo dõi dependency giữa product, API, agent, finance-core, OCR, news và hạ tầng.
- Làm document chính để sau này cập nhật tiến độ thực thi.

## 2. Cách dùng tài liệu này

Khi bắt đầu thực hiện thật, mỗi bước nên có thêm các trường:

- `Trạng thái`: `todo`, `in_progress`, `blocked`, `done`
- `Ngày bắt đầu`
- `Ngày hoàn thành`
- `Người phụ trách`
- `Ghi chú`

Nếu có thay đổi scope:

1. Sửa `PROJECT_BASELINE.md`
2. Sửa file này
3. Sửa `BACKLOG.md`
4. Ghi thêm vào `DECISION_LOG.md` nếu thay đổi là một quyết định kiến trúc hoặc sản phẩm

## 3. Definition of done cho MVP

MVP được xem là đạt khi đồng thời có đủ:

- Người dùng tạo được profile tài chính và ít nhất 2 goals.
- Hệ thống sinh được kế hoạch tiết kiệm nhiều mục tiêu theo mức độ ưu tiên.
- Agent trả lời được ít nhất 3 loại intent: planning, watchlist, explanation.
- Có ít nhất 1 recommendation dạng luật có report backtest từ 5 năm dữ liệu trở lên.
- Người dùng upload được ít nhất 1 sao kê hoặc biên lai và snapshot được cập nhật sau review.
- Hệ thống gửi được ít nhất 1 news alert đúng ngữ cảnh holdings hoặc goals.
- Audit trail và suitability gate hoạt động trên luồng demo chính.

## 4. Critical path

Chuỗi công việc không nên trễ:

1. Foundation và docs
2. Domain model và persistence draft
3. Onboarding và financial snapshot
4. Goal planner
5. Agent explanation và guardrails cơ bản
6. Backtest evidence
7. Demo scenario

OCR và news monitoring là phần rất quan trọng, nhưng không được làm trễ planner, backtest và explanation.

## 5. Kế hoạch tổng thể theo phase

| Phase | Ưu tiên | Kết quả bắt buộc |
| --- | --- | --- |
| P0 Foundation | Must | Repo, docs, config, coding boundary |
| P1 Domain và data | Must | Entities, storage draft, audit model |
| P2 Web experience | Must | Onboarding, dashboard, goal plan views |
| P3 API layer | Must | Route cho onboarding, goals, planner, alerts |
| P4 Agent runtime | Must | Intent routing, tools, explanation, guardrails |
| P5 Finance core | Must | Risk, planner, suitability, rebalance helper |
| P6 Backtest system | Must | Strategy schema, async job, metrics report |
| P7 OCR pipeline | Should | Upload, extraction, reconciliation, review |
| P8 News và alerts | Should | Crawl, scoring, relevance, delivery |
| P9 Security và ops | Must | Auth, audit, observability, fallback |
| P10 Demo và polish | Must | Seed data, scripted walkthrough, final QA |

## 6. Work breakdown chi tiết

## P0. Foundation

Mục tiêu: khóa baseline kỹ thuật, boundary repo và tài liệu thực thi.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P0-01 | Chốt monorepo structure | root | `apps`, `services`, `packages`, `infra`, `docs` | none | Structure rõ và có tài liệu giải thích |
| P0-02 | Chốt naming convention | root, docs | Quy ước đặt tên service, package, event, env var | P0-01 | Có ghi rõ trong docs |
| P0-03 | Chốt stack frontend | `apps/web`, docs | Quyết định framework, router, form, state, auth client | P0-01 | Có decision log và package setup base |
| P0-04 | Chốt stack backend | `apps/api`, `services/*` | Quyết định HTTP framework, validation, queue adapter | P0-01 | Có decision log và package setup base |
| P0-05 | Chốt coding standards | root, docs | Lint, test, typecheck, format, commit convention | P0-03, P0-04 | Có script và quy ước rõ |
| P0-06 | Định nghĩa env contract | root, `packages/config` | `.env.example`, runtime config schema | P0-04 | Mỗi service biết env cần dùng |
| P0-07 | Định nghĩa deployment target | `infra/aws`, docs | Mapping service sang AWS component | P0-04 | Kiến trúc AWS được khóa cho MVP |
| P0-08 | Chuẩn hóa docs living | `docs` | Baseline, roadmap, backlog, detailed plan, decision log | P0-01 | Có thể dùng docs để bám execution |

Việc nên làm thêm trong P0:

- Thêm linting, formatting, typecheck scripts.
- Tạo package cho shared config.
- Ghi rõ coding boundary giữa deterministic core và generative layer.
- Ghi rõ quy ước API versioning và error envelope.

Checkpoint P0:

- Bất kỳ dev nào mở repo cũng biết bắt đầu ở đâu.
- Có một document gốc và một detailed plan để cập nhật.

## P1. Domain và data model

Mục tiêu: khóa nghiệp vụ cốt lõi trước khi build UI và agent logic.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P1-01 | Hoàn thiện user profile schema | `packages/domain` | User, consent, preferences, locale, coaching flags | P0-08 | DTO và domain type đủ dùng |
| P1-02 | Hoàn thiện financial snapshot schema | `packages/domain` | Income, expenses, assets, liabilities, monthly surplus | P1-01 | Field bắt buộc và field optional rõ |
| P1-03 | Hoàn thiện goal schema | `packages/domain` | Goal type, target amount, deadline, priority, risk band | P1-02 | Planner có đủ input để xử lý |
| P1-04 | Hoàn thiện portfolio và position schema | `packages/domain` | Portfolio, positions, holdings by goal | P1-03 | Phục vụ rebalance và relevance scoring |
| P1-05 | Hoàn thiện recommendation schema | `packages/domain` | Recommendation, rationale, risk, alternatives, evidence refs | P1-03 | API và agent dùng cùng contract |
| P1-06 | Hoàn thiện backtest schema | `packages/domain` | Strategy, metrics, assumptions, evidence strength, trades | P1-05 | Worker và UI đọc được report |
| P1-07 | Hoàn thiện OCR schema | `packages/domain` | Import job, extracted field, confidence, review state | P1-02 | OCR pipeline có contract rõ |
| P1-08 | Hoàn thiện news alert schema | `packages/domain` | Article, impact, relevance, recommended action | P1-04 | Alert pipeline có contract rõ |
| P1-09 | Hoàn thiện audit schema | `packages/domain` | Trace id, actor, workflow, tool calls, policy result | P0-07 | Mọi flow đều có chỗ audit |
| P1-10 | Draft persistence model | docs, `infra/aws` | Mapping entity sang relational, object, index, session store | P1-01 tới P1-09 | Có bảng lưu trữ, owner và retention draft |

Việc phải khóa trong P1:

- Enum dùng chung cho risk band, goal priority, recommendation type, alert severity.
- ID convention cho user, goal, watchlist rule, audit ref, backtest job.
- Timestamp và timezone strategy.
- Versioning cho prompt và recommendation explanation.

Checkpoint P1:

- Không còn tranh cãi lớn về “field nào nằm ở đâu”.
- UI, API, worker và agent có thể code song song trên một contract chung.

## P2. Web experience

Mục tiêu: dựng shell giao diện và 5 hành trình chính.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P2-01 | Tạo app shell | `apps/web` | Layout, routing, nav, auth guard, error boundary | P0-03 | Chạy được shell có trang rỗng |
| P2-02 | Tạo design tokens cơ bản | `apps/web` | Màu, spacing, typography, card patterns | P2-01 | UI thống nhất và có theme base |
| P2-03 | Dựng onboarding multi-step | `apps/web` | Steps cho profile, snapshot, risk, goals, consent | P1-01 tới P1-03 | Người dùng nhập full initial context được |
| P2-04 | Dựng dashboard | `apps/web` | Net worth, goals, alerts, watchlist, recommendation summary | P2-01, P1-04 tới P1-09 | Có trang home cho demo |
| P2-05 | Dựng goal planner view | `apps/web` | Goal list, monthly plan, funding gap, priority explanation | P2-03, P5-02 | Hiển thị rõ kết quả planner |
| P2-06 | Dựng recommendation view | `apps/web` | Product card, rationale, assumptions, alternatives | P4-04, P5-03 | Có card giải thích minh bạch |
| P2-07 | Dựng backtest evidence view | `apps/web` | Metrics, assumptions, evidence strength, warning copy | P6-04 | Người dùng đọc được bằng chứng |
| P2-08 | Dựng watchlist UI | `apps/web` | Create hoặc edit rule, trigger status, recent alerts | P3-07, P8-04 | Rule được tạo và hiển thị |
| P2-09 | Dựng OCR upload và review UI | `apps/web` | Upload state, extracted fields, review accept hoặc reject | P7-03 | Người dùng có manual review step |
| P2-10 | Dựng audit hoặc explanation view | `apps/web` | “Vì sao” panel, data timestamp, uncertainty, audit ref | P4-04, P9-03 | Flow demo có thể truy vết |

Thứ tự khuyến nghị trong P2:

1. App shell
2. Onboarding
3. Goal planner page
4. Dashboard
5. Recommendation và backtest
6. OCR, watchlist, audit

Checkpoint P2:

- Có thể quay video demo front-to-back bằng mock data.

## P3. API layer

Mục tiêu: tạo boundary ổn định giữa client, domain và async services.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P3-01 | Chọn và bootstrap HTTP framework | `apps/api` | Server bootstrap, route registry, middleware | P0-04 | Chạy được `/health` và `/v1/meta` |
| P3-02 | Thêm request validation layer | `apps/api` | Validation cho body, params, query | P3-01, P1-* | Route không nhận payload vô nghĩa |
| P3-03 | Thêm auth boundary stub | `apps/api` | Middleware xác thực và user context mock | P3-01 | Có chỗ để gắn auth sau |
| P3-04 | Implement onboarding endpoints | `apps/api` | Profile, snapshot, goal intake endpoints | P1-01 tới P1-03 | UI onboarding có API để gọi |
| P3-05 | Implement planner endpoint | `apps/api` | `POST /v1/goals/plan` | P5-02 | Goal plan được tạo từ API |
| P3-06 | Implement recommendation endpoint | `apps/api` | Product suggestion và explanation route | P4-04, P5-03 | Card recommendation có dữ liệu thật hoặc mock |
| P3-07 | Implement watchlist endpoints | `apps/api` | Create, update, delete rule, list alerts | P1-04, P8-04 | Watchlist flow thông suốt |
| P3-08 | Implement backtest job endpoints | `apps/api` | Create job, fetch result, poll status | P6-04 | UI có thể yêu cầu và đọc report |
| P3-09 | Implement OCR upload init | `apps/api` | Upload token hoặc URL, import record | P7-01 | Người dùng có thể bắt đầu upload |
| P3-10 | Implement chat endpoint | `apps/api` | Session message route, audit ref, warnings | P4-05 | Agent được expose qua API |
| P3-11 | Implement audit query endpoints | `apps/api` | List hoặc search audit events | P1-09, P9-03 | Có flow truy vết cơ bản |

Các việc quality bắt buộc:

- Idempotency cho create job và upload init.
- Structured error format.
- Trace id propagation.
- Rate limit cho upload, chat và backtest request.

Checkpoint P3:

- Client có endpoint để gọi cho luồng demo chính.

## P4. Agent runtime

Mục tiêu: biến proposal “agentic AI” thành workflow có kiểm soát.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P4-01 | Xây intent taxonomy | `services/agent`, docs | planning, recommendation, watchlist, explanation, ocr_help, alert_help | P1-* | Mỗi message được route vào một intent rõ |
| P4-02 | Xây tool interface contract | `services/agent`, `packages/domain` | PlannerTool, BacktestTool, OcrTool, NewsTool, SuitabilityTool | P1-05 tới P1-09 | Agent chỉ gọi tool qua interface có cấu trúc |
| P4-03 | Xây context assembler | `services/agent` | Merge profile, goals, holdings, recent alerts, memory | P1-01 tới P1-09 | Agent có input đầy đủ và dễ test |
| P4-04 | Xây explanation composer | `services/agent` | Output gồm rationale, assumptions, uncertainty, alternatives | P4-02, P5-02, P5-03 | Mọi recommendation có explanation chuẩn |
| P4-05 | Xây guardrail pipeline | `services/agent` | Policy checks, suitability, refusal reason, safe fallback | P4-02, P5-01 | Agent không trả lời vượt policy |
| P4-06 | Xây memory strategy | `services/agent` | Session memory vs durable memory rules | P4-03 | Không lặp lại onboarding mỗi lần chat |
| P4-07 | Xây prompt và template versioning | `services/agent`, docs | Prompt catalog và version refs | P4-01 | Audit truy được prompt version |
| P4-08 | Xây audit emission | `services/agent` | Tool call log, explanation summary, policy outcome | P1-09, P4-05 | Mọi turn agent có audit ref |

Thứ tự khuyến nghị trong P4:

1. Intent taxonomy
2. Tool interface
3. Context assembler
4. Explanation composer
5. Guardrails
6. Audit

Checkpoint P4:

- Agent trả được recommendation có explanation và refusal khi cần.

## P5. Finance core

Mục tiêu: đưa các logic tài chính vào deterministic modules để agent và API tái sử dụng.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P5-01 | Implement dynamic risk scoring | `packages/finance-core` | Risk questionnaire + financial capacity + behavior inputs | P1-01 tới P1-03 | Hệ thống tính ra risk band ổn định |
| P5-02 | Implement priority goal planner | `packages/finance-core` | Monthly allocation, funding gap, projected completion | P1-02, P1-03 | Demo ví dụ từ proposal chạy đúng |
| P5-03 | Implement product recommendation scoring | `packages/finance-core` | Candidate filter, score, rationale tags | P1-03 tới P1-05 | Có ranking có giải thích rule-based |
| P5-04 | Implement rebalance helper | `packages/finance-core` | Drift detection, threshold check, proposed trades | P1-04, P5-01 | Danh mục lệch ngưỡng có đề xuất |
| P5-05 | Implement watchlist signal interpreter | `packages/finance-core` | Giá hoặc RSI hoặc event trigger sang summary và action suggestion | P1-04 | Có logic giải nghĩa trigger |
| P5-06 | Implement discipline score | `packages/finance-core` | Savings streak, panic sell flag, plan adherence | P1-02, P1-03, P1-04 | Có chỉ số coaching nội bộ |
| P5-07 | Implement suitability checker | `packages/finance-core` | Risk, liquidity, deadline, product constraint gate | P5-01, P5-03, P5-04 | Recommendation có thể bị chặn đúng lúc |
| P5-08 | Thêm unit test matrix | tests | Example cases cho planner, risk, suitability, rebalance | P5-01 tới P5-07 | Core logic được test trên case mẫu |

Case bắt buộc phải test:

- Mục tiêu ưu tiên cao ăn hết monthly surplus.
- Goal đã đủ tiền thì contribution về 0.
- User risk conservative không nhận recommendation quá aggressive.
- Backtest evidence yếu thì recommendation có cảnh báo.
- Drift vượt ngưỡng thì rebalance proposal được tạo.

Checkpoint P5:

- API và agent có deterministic outputs để dựa vào recommendation.

## P6. Backtest system

Mục tiêu: mọi strategy dạng luật đều có thể được chạy backtest và trình bày bằng chứng.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P6-01 | Định nghĩa strategy schema | `packages/domain` | Rule expression, params, universe, assumptions | P1-06 | Strategy được serialize và audit |
| P6-02 | Định nghĩa market data contract | `packages/domain`, docs | Candle schema, corporate action handling, freshness rules | P6-01 | Worker nhận được data contract rõ |
| P6-03 | Implement backtest engine v1 | `packages/finance-core` | All-in/all-out simulation, equity curve, trade log | P6-01, P6-02 | Chạy được trên dữ liệu local hoặc mock |
| P6-04 | Implement metrics layer | `packages/finance-core` | CAGR, volatility, max drawdown, sharpe, win rate, turnover | P6-03 | Report có đủ chỉ số proposal yêu cầu |
| P6-05 | Implement async job handler | `services/backtest-worker` | Receive job, run simulation, persist result, emit event | P6-03, P6-04 | API tạo job và worker trả kết quả được |
| P6-06 | Thêm assumption và disclaimer builder | `services/backtest-worker` | Phí, trượt giá, dữ liệu thiếu, disclaimer | P6-04 | Report có assumptions minh bạch |
| P6-07 | Thêm weak evidence gate | `services/agent`, `packages/finance-core` | Threshold cho weak, moderate, strong evidence | P6-04, P4-05 | Agent biết hạ mức recommendation khi bằng chứng yếu |
| P6-08 | Dựng UI report mapping | `apps/web` | Chart, metrics, warnings, compare baseline | P2-07, P6-05 | Người dùng đọc được report dễ hiểu |

Lưu ý bắt buộc trong P6:

- Strategy schema phải cho phép audit lại 100%.
- Metrics phải lưu kèm timestamp dữ liệu.
- Nếu dữ liệu không đủ 5 năm, hệ thống phải refuse hoặc warning rõ.
- Report phải tách `observed result` và `agent interpretation`.

Checkpoint P6:

- Có 1 strategy demo chạy trọn luồng từ API đến UI.

## P7. OCR pipeline

Mục tiêu: cho người dùng upload tài liệu và cập nhật snapshot hoặc transactions sau review.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P7-01 | Tạo upload flow | `apps/api`, `apps/web` | Upload request, raw file metadata, import job record | P3-09 | Người dùng bắt đầu upload được |
| P7-02 | Tích hợp OCR provider contract | `services/*`, docs | Request hoặc response mapper cho Textract hoặc provider khác | P7-01 | Worker nhận output có cấu trúc |
| P7-03 | Implement normalization và confidence scoring | `packages/finance-core`, `services/*` | Extracted line items, confidence, document type | P7-02 | Có confidence để route review |
| P7-04 | Implement manual review state machine | `packages/domain`, `apps/web`, `apps/api` | pending_review, accepted, corrected, rejected | P7-03 | Người dùng có thể xác nhận hoặc sửa |
| P7-05 | Implement reconciliation vào snapshot | `packages/finance-core`, `apps/api` | Mapping line items sang transaction rồi sang snapshot diff | P7-04 | Sau accept thì snapshot được cập nhật |
| P7-06 | Implement audit và retention rules | docs, `services/*` | Log extraction version, document hash, retention | P7-02 | OCR flow audit được và biết lưu bao lâu |

Checkpoint P7:

- Người dùng upload 1 sao kê, review 1 giao dịch và thấy snapshot thay đổi.

## P8. News và alerts

Mục tiêu: lấy tin, chấm impact, lọc theo context user và gửi đúng alert.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P8-01 | Định nghĩa nguồn news MVP | docs, config | RSS hoặc API list, category, refresh interval | P0-04 | Có danh sách nguồn chốt |
| P8-02 | Build ingest worker | service mới hoặc worker module | Pull tin theo lịch, normalize metadata | P8-01 | Tin đi vào kho raw hoặc index |
| P8-03 | Build summarization và classification pipeline | `services/*` | Summary, topic, severity, entities | P8-02 | Article được gán nhãn có cấu trúc |
| P8-04 | Build user relevance scoring | `packages/finance-core`, `services/*` | Match holdings, sectors, goals, deadlines | P1-03, P1-04, P8-03 | Alert chỉ phát cho user liên quan |
| P8-05 | Build notification policy | API, worker, docs | Threshold, cooldown, dedupe, quiet hours | P8-04 | Người dùng không bị spam |
| P8-06 | Expose alert feed trong API và UI | `apps/api`, `apps/web` | Alert list, seen state, severity badge | P3-07, P2-08 | Dashboard có alert thật và có context |

Checkpoint P8:

- Ít nhất 1 tin có impact cao được route đúng tới persona demo.

## P9. Security, compliance và operations

Mục tiêu: có khung vận hành an toàn ngay từ MVP.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P9-01 | Implement auth boundary | `apps/api`, `apps/web`, docs | Sign-in flow hoặc mock auth có role | P3-03 | Route không còn “anonymous by default” |
| P9-02 | Định nghĩa PII handling rules | docs, `packages/config` | Tokenization, encryption, prompt redaction | P1-01, P0-07 | Có chính sách rõ cho raw và derived data |
| P9-03 | Implement audit sink | API, agent, worker | Append-only event log và query route | P3-11, P4-08 | Có event cho mọi workflow chính |
| P9-04 | Implement policy refusal codes | agent, finance-core | refusal_reason, safe_alternative | P4-05 | Vi phạm policy sẽ bị chặn và giải thích được |
| P9-05 | Thêm observability baseline | infra, services | Metrics, logs, trace ids, error alert | P3-01, P4-08, P6-05 | Lỗi chính có thể debug được |
| P9-06 | Thêm stale-data và degraded-mode handling | API, agent, worker | Warnings khi market hoặc news data cũ hoặc service lỗi | P6-02, P8-02 | Người dùng biết hệ thống đang “không đầy đủ” |
| P9-07 | Thêm backup và recovery notes | docs, infra | RTO hoặc RPO draft cho relational, raw, audit data | P0-07 | Có tài liệu vận hành cơ bản |

Checkpoint P9:

- Demo không mơ hồ về tuân thủ; có refusal và audit rõ ràng.

## P10. Demo, QA và polish

Mục tiêu: biến hệ thống thành demo thuyết phục, ổn định và dễ trình bày.

| ID | Bước | Khu vực repo | Output cần có | Dependency | Done when |
| --- | --- | --- | --- | --- | --- |
| P10-01 | Tạo 3 persona demo | docs, seed data | Sinh viên mới đi làm, gia đình trẻ, nhà đầu tư có watchlist | P1-* | Mỗi persona có profile, goals, holdings rõ |
| P10-02 | Tạo scripted walkthrough | docs | Script 5 đến 7 phút cho flow demo chính | P2 tới P9 | Demo có cấu trúc, không lan man |
| P10-03 | Seed data và fixtures | API, worker, web | Mock market data, news data, OCR docs, portfolios | P6-05, P8-06, P7-05 | Demo chạy không phụ thuộc internet |
| P10-04 | End-to-end QA | toàn repo | Checklist cho planner, backtest, OCR, alert, audit | P2 tới P9 | Case chính pass trên môi trường demo |
| P10-05 | UX polish | `apps/web` | Loading, empty states, error states, warning copy | P2 tới P9 | Demo mượt và dễ hiểu |
| P10-06 | Failure mode rehearsal | docs, web, api | Stale data, OCR low confidence, weak backtest, refusal policy | P9-06 | Có cách trình bày cả case xấu |
| P10-07 | Final architecture và ops review | docs | Chốt docs sau cùng để nộp hoặc demo | P10-04 | Tài liệu và implementation khớp nhau |

Checkpoint P10:

- Có thể demo liền mạch từ onboarding đến recommendation có bằng chứng.

## 7. Thứ tự làm việc đề xuất cho 1 người hoặc team nhỏ

Nếu chỉ có 1 người hoặc team rất nhỏ, thứ tự khuyến nghị là:

1. P0 Foundation
2. P1 Domain và data
3. P5 Finance core
4. P3 API layer cho onboarding và planner
5. P2 Web onboarding và planner views
6. P4 Agent runtime
7. P6 Backtest system
8. P2 Recommendation và backtest views
9. P9 Audit và guardrails
10. P7 OCR
11. P8 News và alerts
12. P10 Demo và polish

Lý do:

- Finance core và domain phải ổn định trước để UI hoặc API không bị rework lớn.
- Backtest là proof point quan trọng nhất sau planner.
- OCR và news có thể mock sau nếu cần tránh trễ demo.

## 8. Milestone chi tiết theo tuần

### Tuần 1

- Hoàn tất P0
- Xong P1-01 đến P1-05
- Chốt frontend và backend stack

### Tuần 2

- Xong P1-06 đến P1-10
- Xong P5-01 và P5-02
- Bắt đầu P3-01 đến P3-05

### Tuần 3

- Xong onboarding UI hoặc API
- Xong planner UI hoặc API
- Bắt đầu P4-01 đến P4-04

### Tuần 4

- Xong P5-03 đến P5-07
- Xong P4-05 đến P4-08
- Có recommendation flow có explanation

### Tuần 5

- Xong P6-01 đến P6-05
- Hiển thị được report backtest có metrics

### Tuần 6

- Xong P7-01 đến P7-05
- OCR review flow hoạt động

### Tuần 7

- Xong P8-01 đến P8-06
- Xong P9-01 đến P9-06

### Tuần 8

- Xong P10-01 đến P10-07
- Chốt docs, rehearse demo, xử lý bug mức cao nhất

## 9. Checklist chi tiết theo màn hình

### Onboarding

- Profile basics
- Income và expenses
- Assets và liabilities
- Emergency fund
- Risk questionnaire
- Goals with priority
- Consent và explanation about boundaries

### Dashboard

- Net worth summary
- Goal progress
- Monthly plan
- Recommendation summary
- Watchlist summary
- Alerts summary
- OCR import status
- Audit hoặc explanation quick links

### Recommendation detail

- Recommendation title
- Why this fits
- Main risks
- Key assumptions
- Alternative options
- What would change this advice
- Evidence reference
- Data freshness timestamp

### Backtest detail

- Strategy name
- Universe
- Horizon
- Metrics
- Assumptions
- Weaknesses
- Warning copy
- Audit reference

## 10. Checklist chi tiết theo dữ liệu

### Bắt buộc cho planner

- Monthly surplus
- Goal target amount
- Goal deadline
- Goal priority
- Goal risk band
- Existing progress toward goal

### Bắt buộc cho recommendation

- Risk band
- Liquidity need
- Time horizon
- Product fee
- Product risk label
- Suitability gate result

### Bắt buộc cho alert

- Source timestamp
- Severity
- Related holdings hoặc goals
- Recommended user action
- Cooldown hoặc dedupe metadata

## 11. Open questions cần chốt sớm

- Frontend sẽ dùng framework nào?
- Market data provider MVP là gì?
- News source MVP là gì?
- Mức độ chi tiết của recommendation scoring đến đâu trong hackathon?
- Audit sẽ lưu ở relational table hay append-only log riêng?
- OCR sẽ auto-apply với confidence cao hay vẫn bắt buộc review?

## 12. Next 15 việc nên làm ngay

1. Chốt frontend stack và ghi vào decision log.
2. Chốt backend HTTP hoặc validation stack và ghi vào decision log.
3. Bổ sung lint, format, typecheck scripts.
4. Chốt enum và ID convention trong `packages/domain`.
5. Hoàn thiện schema user, profile, goal, backtest và audit.
6. Draft persistence map cho relational, object, session và search.
7. Hoàn thiện dynamic risk scoring v1.
8. Hoàn thiện planner theo ví dụ proposal.
9. Dựng API routes cho onboarding và planner.
10. Dựng app shell và onboarding flow.
11. Dựng planner result page.
12. Xây intent taxonomy và explanation composer.
13. Định nghĩa strategy schema cho backtest.
14. Xây async backtest job flow.
15. Chuẩn bị 1 persona demo và 1 bộ market data mock.

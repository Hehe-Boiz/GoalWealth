# GoalWealth

GoalWealth là nền tảng tư vấn tài chính cá nhân hóa theo mục tiêu, được dựng base từ proposal `GoalWealth_Proposal_VI.docx.pdf`.

Repo hiện được tổ chức để phát triển MVP theo các luồng chính:

- `apps/web`: giao diện web và hành trình người dùng.
- `apps/api`: HTTP API và lớp orchestration cho client.
- `services/agent`: agent điều phối chat, planning, guardrails và giải thích.
- `services/backtest-worker`: worker xử lý backtest, simulation và tác vụ nền.
- `packages/domain`: model nghiệp vụ, DTO và hợp đồng giữa các module.
- `packages/finance-core`: hàm tính toán cốt lõi cho planner và backtest.
- `packages/config`: biến môi trường, feature flags và service registry.
- `infra/aws`: định hướng hạ tầng AWS cho MVP.
- `docs`: bộ tài liệu sống để tiếp tục cập nhật trong quá trình phát triển.

Tài liệu nên đọc trước:

1. `docs/PROJECT_BASELINE.md`
2. `docs/KE_HOACH_TRIEN_KHAI_CHI_TIET.md`
3. `docs/ARCHITECTURE.md`
4. `docs/MVP_ROADMAP.md`
5. `docs/BACKLOG.md`

Nguồn scope gốc:

- `GoalWealth_Proposal_VI.docx.pdf`

Base hiện tại ưu tiên:

- Rõ ràng ranh giới giữa onboarding, goal planner, backtesting, OCR, news và guardrails.
- Dễ mở rộng thành hệ thống AWS event-driven sau này.
- Giữ `docs/` là nguồn cập nhật chính cho scope, decision và tiến độ.

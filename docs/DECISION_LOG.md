# Decision Log

## D-001: Chọn monorepo structure cho MVP

- Ngày: 2026-03-08
- Trạng thái: accepted
- Quyết định: Tách repo theo `apps`, `services`, `packages`, `infra`, `docs`.
- Lý do: MVP có nhiều luồng song song và cần boundary rõ giữa API, agent, worker và finance-core.
- Hệ quả: Cần thêm workspace config và quy ước imports nội bộ.

## D-002: `docs/PROJECT_BASELINE.md` là tài liệu gốc của repo

- Ngày: 2026-03-08
- Trạng thái: accepted
- Quyết định: `docs/PROJECT_BASELINE.md` là tài liệu gốc để cập nhật scope, assumptions và progress.
- Lý do: Proposal là input ban đầu, nhưng repo cần một tài liệu sống để tiếp tục chốt architecture, backlog và milestones.
- Hệ quả: Mọi thay đổi lớn phải đồng bộ trong `docs`.

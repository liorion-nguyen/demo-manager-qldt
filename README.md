## Cấu trúc dự án Next.js đề xuất (Next 13+ App Router)

```
src/
├─ app/                   # App Router: layout, page, route handler
│  ├─ (marketing)/        # Route group cho các phần tách biệt
│  ├─ api/                # Route handler (REST, webhooks)
│  └─ globals.css         # Global styles
├─ features/              # Tổ chức theo tính năng (feature-driven)
│  └─ <feature-name>/
│     ├─ components/      # Thành phần UI riêng của feature
│     ├─ hooks/           # Hook liên quan đến feature
│     ├─ lib/             # Logic thuần của feature (formatters, helpers)
│     ├─ services/        # Gọi API hoặc hành vi side-effect
│     └─ index.ts         # Public API xuất ra cho feature
├─ components/
│  ├─ ui/                 # Atomic/presentational components tái dùng
│  ├─ layout/             # Layout components dùng chung
│  └─ form/               # Input, Form, Validation helpers
├─ hooks/                 # Hook dùng chung giữa nhiều feature
├─ lib/                   # Core domain logic, validators, parsing
├─ utils/                 # Helper thuần túy, không side-effect
├─ services/              # Tầng giao tiếp bên ngoài (API client, SDK)
├─ providers/             # Context, Theme, QueryClient, i18n
├─ stores/                # Zustand/Jotai/Recoil store
├─ styles/                # File style (CSS Modules, Tailwind config)
├─ types/                 # Kiểu dùng chung (TypeScript)
├─ config/                # Config cho app, env, constants
├─ test/                  # Utils cho testing, mock server
└─ middleware.ts          # Next middleware (auth, rewrite, logging)
```

### Nguyên tắc tổ chức chính
- **Feature-first**: Mọi logic UI/Business nên sống trong `features/<feature>` để dễ scale và tránh dependency vòng.
- **Tách shared layer rõ ràng**: `components`, `hooks`, `utils`, `lib` chỉ chứa code thực sự dùng chung, tránh đẩy mọi thứ lên vì “có thể” dùng lại.
- **Colocation thông minh**: Đặt file gần nơi sử dụng nhất (component, test, styles) để dễ tìm và refactor.
- **Public API rõ**: Mỗi feature dùng `index.ts` để export những gì public. Các module khác chỉ import từ đây để tránh phụ thuộc nội bộ.
- **Server/Client boundary**: Dùng cờ `use client` trong component/hook cần browser API; mặc định ưu tiên component server để tận dụng streaming và caching.
- **Side-effect isolation**: API call, storage, analytics nên nằm trong `services` hoặc `features/.../services` và dùng adapter pattern để dễ test/mock.
- **Typing & validation**: Dùng Zod/Tsup hoặc tương tự ở `lib/validators` để đảm bảo dữ liệu đầu vào/ra consistent.

### Quy ước bổ sung
- `tests`: Viết unit test/ integration test cùng cấp với file (ví dụ `component.test.tsx`) và util chung để trong `test/`.
- `e2e`: Nếu dùng Playwright/Cypress, tạo thư mục `e2e/` ngay dưới root.
- `docs/`: Tài liệu nội bộ (ADR, checklist) hoặc Storybook docs.
- `scripts/`: CLI build, migrate, seed.
- `public/`: Asset tĩnh, icon, manifest.

### Công nghệ gợi ý đi kèm
- Styling: Tailwind CSS + CSS Modules/Vanilla Extract cho case đặc biệt.
- State: React Server Components + TanStack Query/Zustand tùy nhu cầu.
- Form: React Hook Form + Zod resolver.
- API layer: OpenAPI/ tRPC nếu cần type-safe, hoặc fetch + swr/query.
- Testing: Vitest/Testing Library, Playwright cho end-to-end.

Chuẩn này giúp dễ mở rộng, phân quyền trên codebase và bám sát xu hướng Next.js hiện tại (App Router, feature-driven, colocation).
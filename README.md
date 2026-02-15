# AI Card Studio MVP

MVP платформы "Canva-стайл редактор карточек для маркетплейсов" на `Next.js App Router + TypeScript`.

## Что реализовано

- Mock auth + onboarding (`/auth`) с ролью `Пользователь`/`Админ`
- Dashboard проектов (`/dashboard`) с плиткой/таблицей, поиском, фильтрами
- Wizard создания проекта (`/projects/new`) с сохранением прогресса
- Генерация карточек (`/projects/[projectId]/generate`) с прогрессом и шагами
- Галерея результатов (`/projects/[projectId]/results`) на 5 вариантов
- Canva-like editor (`/projects/[projectId]/editor/[variantId]`):
  - drag/resize элементов
  - слои
  - правка текста
  - safe-area
  - quick presets (Apply premium, Auto align, Improve contrast)
  - undo/redo (history stack)
  - экспорт PNG/JPG через `html-to-image`
- Админка промптов:
  - список (`/admin/prompts`)
  - Prompt Builder (`/admin/prompts/[promptId]`)
  - Zod валидации
  - enable/disable и версии
  - preview рендера шаблона

## Стек

- `next@16` + `react@19` + `typescript`
- `tailwindcss@4`
- UI в стиле `shadcn/ui` (Radix + cva)
- `zustand` (auth/wizard/editor)
- `@tanstack/react-query` (API запросы)
- `zod` + `react-hook-form`
- `framer-motion`
- `react-rnd` (editor)
- `html-to-image` (export)
- `sonner` (toast)

## Установка и запуск (pnpm)

```bash
pnpm install
pnpm dev
```

Открыть: `http://localhost:3000`

Проверка:

```bash
pnpm lint
pnpm build
```

## Запуск через Docker

### Вариант 1: Docker Compose (рекомендуется)

```bash
docker compose up --build
```

Открыть: `http://localhost:3000`

Остановить:

```bash
docker compose down
```

### Вариант 2: Docker CLI

```bash
docker build -t ai-card-studio .
docker run --rm -p 3000:3000 --name ai-card-studio ai-card-studio
```

Открыть: `http://localhost:3000`

## Docker-файлы

- `Dockerfile` — multi-stage production build (`next build` + standalone runtime)
- `.dockerignore` — исключения для ускорения сборки
- `docker-compose.yml` — быстрый запуск приложения на порту `3000`

## Маршруты

- `/` — landing
- `/auth` — вход + onboarding
- `/dashboard` — проекты
- `/projects/new` — wizard
- `/projects/[projectId]/generate` — прогресс генерации
- `/projects/[projectId]/results` — галерея вариантов
- `/projects/[projectId]/editor/[variantId]` — редактор
- `/admin/prompts` — список шаблонов
- `/admin/prompts/[promptId]` — редактор шаблона

## Mock API

- `POST /api/projects` — создать проект
- `GET /api/projects` — список проектов
- `GET /api/projects/:id` — проект
- `POST /api/generate` — старт генерации, возвращает `jobId`
- `GET /api/generate/:jobId` — прогресс + варианты
- `GET /api/prompts` — список шаблонов
- `POST /api/prompts` — create/update шаблона

Дополнительно для редактора:

- `GET /api/projects/:id/variants/:variantId` — получить variant

## Структура

```txt
app/
  auth/
  dashboard/
  projects/
    new/
    [projectId]/
      generate/
      results/
      editor/[variantId]/
  admin/prompts/
  api/
components/
  ui/
  domain/
  layout/
lib/
store/
hooks/
```

## Как добавить shadcn/ui в проект

В проекте уже используются шадсн-паттерны (`components/ui` + Radix + cva). Если нужно подключить официальный CLI:

```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button input select tabs dialog sheet tooltip dropdown-menu card table skeleton progress badge switch
```

Если CLI спросит про стиль/цвета, можно оставить defaults и использовать текущие токены из `app/globals.css`.

## Примечания по MVP

- Генерация — mock (in-memory), без реального AI
- Хранилище — in-memory + client-side persistence в Zustand
- Архитектура разделена так, чтобы позже подключить БД/очередь без переписывания UI

# Fumadocs

This site is built with [Fumadocs](https://fumadocs.dev) on Next.js. The APIs and conventions of Fumadocs may differ from your training data, so check its docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/next/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/next/guides/customize-ui.md
- Changing the theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/next/upgrade.md
- Other tasks: https://fumadocs.dev/llms.txt lists every docs page.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Design system

- The docs use Fumadocs Spacious. The route and page shells live in `app/(docs)/layout.tsx` and `app/(docs)/[...slug]/page.tsx`. Shared navigation options live in `lib/layout.shared.tsx`, and local layout slots live under `layouts/`. Check which slots the route actually uses before editing a local implementation.
- Tailwind CSS and the Fumadocs neutral, preset, and Spacious styles are loaded in `app/global.css`. The light theme uses near-white surfaces with a green tint. The dark theme uses charcoal surfaces. Both use green for primary actions and accents. The root layout loads Inter for site typography.
- Use semantic `fd-*` utilities for UI colors. Use `bg-fd-background` for the page, `bg-fd-card` for cards, `bg-fd-popover` for overlays, and `border-fd-border` for outlines. Pair primary and accent surfaces with their matching foreground tokens. Use `text-fd-muted-foreground` for supporting text and `ring-fd-ring` for keyboard focus.
- Reuse the Base UI wrappers and shared variants in `components/ui/`, including `buttonVariants` for buttons. Use Lucide icons for controls. Keep the existing responsive navigation, visible keyboard focus, and reduced-motion behavior when editing shared layouts.

## Code style

- Use strict TypeScript and function components. Keep App Router pages and layouts as Server Components by default. Add `"use client"` to components that need client hooks, event handlers, or browser APIs.
- Use the `@/` alias for project-wide imports and `import type` for type-only dependencies. Reuse `cn` from `lib/cn.ts` to compose conditional classes and shared variants when components already provide them.
- Follow `.prettierrc` for new code. Use two-space indentation, double quotes for JavaScript and TypeScript strings, no semicolons, and ES5 trailing commas. Keep formatting changes scoped to the lines you edit.
- Run `pnpm types:check` and `pnpm lint` for code changes. Use `pnpm build` when a change affects routing, production rendering, or MDX integration.

## Course authoring

- Lessons live in `content/docs/course/` and reference pages live in `content/docs/reference/`. Both use MDX with `title` and `description` frontmatter. Chapter navigation and page order live in `meta.json` alongside the lessons.
- When revising a lesson, fill gaps within its topic. Assume students are new to DevOps and may be using the tools for the first time. Define unfamiliar terms on first use and explain why each major action is needed.
- Whenever a lesson introduces a command or tool, check `content/docs/reference/` for an existing explanation. If coverage is missing, extend the relevant article or create one and add it to the reference index and `meta.json`. Explain what the tool or command does, when to use it, what its parameters mean, and how to verify the result with a practical example.
- At first use in the lesson, link directly to the relevant reference section using a relative MDX link such as `[Проверка порта SSH](../../reference/ssh.mdx#port)`. Keep the instructions, required values, and expected result in the lesson. Put the detailed explanation in the reference.
- Make instructions usable without prior setup knowledge. State prerequisites, where to run each command, which example values students should replace, and how to verify the result. Add examples or troubleshooting where they help students complete the lesson.
- Write lesson prose in Russian and keep command syntax and interface labels as shown in the tool. Use Fumadocs `Callout` for warnings or notes and fenced code blocks with a language identifier for commands and examples.
- In lessons and reference pages, use the original technical terms from the tool’s documentation and UI when a Russian translation could obscure the meaning. Explain each term in plain Russian on first use and use it consistently afterwards. Keep established Russian forms such as «пайплайн» for pipeline. For GitHub Actions, distinguish workflow, job, step, action, and runner. For example, write «Пайплайну нужен доступ на чтение кода» when explaining workflow permissions.
- When adding or revising command-line examples in lessons and reference pages, import `Terminal` from `@/components/terminal` and wrap each executable command block in `<Terminal>`. Use a fenced block with the appropriate shell language and `title="Терминал"`, as in `content/docs/course/git-and-fundamentals-ci-cd/branching-strategy.mdx`. Keep only executable commands inside the fence. The component displays the `$` prompt automatically. Pass sample output as a string through the optional `output` prop so the copy button copies only the commands. Use regular fenced blocks for file contents and configuration examples.
- In lesson prose and figure captions, use the ASCII hyphen `-` in place of en dashes and em dashes. Preserve literal text in commands, code, paths, and interface labels.
- Use plain Markdown headings for lesson sections and procedures. Do not use the Fumadocs `Steps` or `Step` components. When a procedure needs numbered steps, use the exact heading format `## Шаг 1. Заголовок шага` and number the steps in order.
- When adding or revising diagrams of Git history, request routing, service dependencies, or other flows, use the interactive Fumadocs `GraphView` from `@/components/graph-view`. Follow the example in `content/docs/course/git-and-fundamentals-ci-cd/branching-strategy.mdx` and extend the component when the diagram needs a different layout. Replace text diagrams built with arrows, indentation, or tree characters such as `├─` and `└─`, including those in fenced code blocks.
- Give each node a short label and a description in Russian. Show the direction of the flow, distinguish branches by color and labels, and explain how to read the graph. For Nginx routing, show the browser, VirtualBox, Nginx, Web, and API as separate nodes. Label the ports and paths and explain why the API receives `/products` for a request to `/api/products`. Check that the labels fit on mobile and that students can select nodes with a mouse, touch, or keyboard.
- Store lesson images under `public/` in the relevant chapter directory. Always give images descriptive kebab-case filenames based on the corresponding lesson text. Rename generic or timestamped files and update their references in MDX. Do not open, preview, or analyze the image files.
- In MDX, place the image first inside a `figure`, followed immediately by a centered `figcaption` in smaller type. Use the exact caption format `Рис. 1. Описание рисунка`. Number figures sequentially in page order and write each description from the text of the corresponding lesson block.

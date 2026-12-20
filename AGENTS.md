<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## このリポジトリのルール

- 記事の取得は `src/lib/content/` だけで行う。画面（`src/app/`）から microCMS SDK を直接呼ばない。
- 新しい取得元は `src/lib/content/sources/` に `ContentSource` を実装して追加し、`src/lib/content/index.ts` で切り替える。
- 秘密の値（API キーなど）はコードに書かず、環境変数で渡す。
- 説明やコメントは日本語で、短く書く。


# Project Agent Instructions

## 1. Context Efficiency
- Inspect only files directly relevant to the requested task.
- Do not scan the entire repository unless explicitly necessary.
- Never inspect node_modules recursively.
- Read only the relevant Next.js documentation pages.
- Avoid reopening files already inspected unless necessary.
- Do not load large files when a smaller relevant section is sufficient.
- Do not repeat terminal commands that have already succeeded.

## 2. Implementation Rules
- Make the smallest correct change.
- Preserve existing architecture and conventions.
- Do not refactor unrelated code.
- Do not rewrite entire files for minor changes.
- Reuse existing components, functions and utilities.
- Avoid unnecessary dependencies and additional files.
- Preserve existing user changes.

## 3. Agent Workflow
1. Identify the relevant files.
2. Inspect the necessary code and documentation.
3. Implement the requested change.
4. Verify the affected functionality.
5. Report the outcome concisely.

- Do not run the entire test suite for minor changes.
- Do not perform unrelated cleanup.
- Stop when the requested task is complete.

## 4. Communication
- Keep responses concise.
- Avoid repeating explanations.
- Do not provide lengthy summaries unless requested.
- Report modified files and verification results.
- Ask before expanding the task scope.

## 5. Safety
- Never delete files without permission.
- Never overwrite existing user work.
- Never expose environment variables, credentials or secrets.
- Ask before executing destructive commands.
- Do not silently change project configuration.

---

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
